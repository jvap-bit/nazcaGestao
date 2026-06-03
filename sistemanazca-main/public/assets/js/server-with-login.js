const express = require('express');
const cors = require('cors');
const emailjs = require('@emailjs/nodejs');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// =====================================================
// CONFIGURAÇÃO
// =====================================================

const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || '7ANezqEtj72uToXkI';
const EMAILJS_PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY || '79Rh5_OIdQBzd9XUXw2QV';
const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID || 'service_98olkn6';
const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID || 'template_uda3rjr';
const JWT_SECRET = process.env.JWT_SECRET || 'secret-key-change-in-production';
const JWT_EXPIRY = '7d';

console.log('Inicializando EmailJS com:');
console.log('Public Key:', EMAILJS_PUBLIC_KEY ? '✓' : '✗');
console.log('Private Key:', EMAILJS_PRIVATE_KEY ? '✓' : '✗');
console.log('Service ID:', EMAILJS_SERVICE_ID);
console.log('Template ID:', EMAILJS_TEMPLATE_ID);

// Inicializar EmailJS
emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY,
  privateKey: EMAILJS_PRIVATE_KEY
});

// =====================================================
// MOCK DATABASE - Substituir por MySQL/MongoDB real
// =====================================================

const users = [];

// =====================================================
// MIDDLEWARE: VALIDAR TOKEN
// =====================================================

function validateToken(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Token não fornecido'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Token inválido ou expirado'
    });
  }
}

// =====================================================
// UTILITY: ENVIAR EMAIL
// =====================================================

async function sendEmail(email, name, subject, message) {
  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: email,
        to_name: name,
        subject: subject,
        message: message,
        pop_code: 'AUTH',
        pop_title: subject
      }
    );
    console.log(`✅ Email enviado para ${email}`);
    return true;
  } catch (error) {
    console.error(`❌ Erro ao enviar email para ${email}:`, error);
    return false;
  }
}

// =====================================================
// ENDPOINT: REGISTRO DE USUÁRIO
// =====================================================

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, matricula, cargo, password, confirmPassword } = req.body;

    console.log('📝 Novo registro:', { name, email, matricula, cargo });

    // ===== VALIDAÇÃO =====
    if (!name || !email || !matricula || !cargo || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        error: 'Faltam campos obrigatórios',
        required: ['name', 'email', 'matricula', 'cargo', 'password', 'confirmPassword']
      });
    }

    // Validar cargos permitidos
    const validCargos = ['operador', 'tecnico', 'qualidade', 'gerente', 'admin'];
    if (!validCargos.includes(cargo)) {
      return res.status(400).json({
        success: false,
        error: 'Cargo inválido',
        validCargos
      });
    }

    // Verificar se o email já existe
    if (users.some(u => u.email === email)) {
      return res.status(409).json({
        success: false,
        error: 'E-mail já cadastrado no sistema'
      });
    }

    // Verificar se a matrícula já existe
    if (users.some(u => u.matricula === matricula)) {
      return res.status(409).json({
        success: false,
        error: 'Matrícula já cadastrada no sistema'
      });
    }

    // Validar senhas
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        error: 'As senhas não correspondem'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'Senha deve ter pelo menos 8 caracteres'
      });
    }

    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      return res.status(400).json({
        success: false,
        error: 'Senha deve conter letras maiúsculas e números'
      });
    }

    // Hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Criar usuário
    const user = {
      id: Date.now().toString(),
      name,
      email,
      matricula,
      cargo,
      password: hashedPassword,
      createdAt: new Date(),
      ativo: true,
      ultimo_acesso: null
    };

    users.push(user);
    console.log(`✅ Usuário criado: ${email}`);

    // Criar token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, cargo: user.cargo, name: user.name },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRY }
    );

    // Enviar email de boas-vindas
    await sendEmail(
      email,
      name,
      'Bem-vindo ao NazcaGestão',
      `Olá ${name}! Sua conta foi criada com sucesso. Você está cadastrado como ${cargo}.`
    );

    res.status(201).json({
      success: true,
      message: 'Conta criada com sucesso',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        cargo: user.cargo,
        matricula: user.matricula
      },
      token
    });

  } catch (error) {
    console.error('❌ Erro ao registrar:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao criar conta',
      details: error.message
    });
  }
});

// =====================================================
// ENDPOINT: LOGIN DE USUÁRIO
// =====================================================

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('🔐 Tentativa de login:', email);

    // Validação
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'E-mail e senha são obrigatórios'
      });
    }

    // Procurar usuário
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'E-mail ou senha incorretos'
      });
    }

    if (!user.ativo) {
      return res.status(403).json({
        success: false,
        error: 'Conta desativada. Contate o administrador.'
      });
    }

    // Verificar senha
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        error: 'E-mail ou senha incorretos'
      });
    }

    // Atualizar último acesso
    user.ultimo_acesso = new Date();

    // Criar token
    const token = jwt.sign(
      { id: user.id, email: user.email, cargo: user.cargo, name: user.name },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRY }
    );

    console.log(`✅ Login bem-sucedido: ${email}`);

    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        cargo: user.cargo,
        matricula: user.matricula
      },
      token
    });

  } catch (error) {
    console.error('❌ Erro ao fazer login:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao fazer login',
      details: error.message
    });
  }
});

// =====================================================
// ENDPOINT: VALIDAR TOKEN
// =====================================================

app.post('/api/auth/verify', validateToken, (req, res) => {
  res.json({
    success: true,
    message: 'Token válido',
    user: req.user
  });
});

// =====================================================
// ENDPOINT: RECUPERAR DADOS DO USUÁRIO
// =====================================================

app.get('/api/auth/me', validateToken, (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado'
      });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        cargo: user.cargo,
        matricula: user.matricula,
        ativo: user.ativo,
        createdAt: user.createdAt,
        ultimo_acesso: user.ultimo_acesso
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Erro ao recuperar dados',
      details: error.message
    });
  }
});

// =====================================================
// ENDPOINT: LOGOUT (apenas clearing do token no cliente)
// =====================================================

app.post('/api/auth/logout', validateToken, (req, res) => {
  // O logout é feito no cliente removendo o token do localStorage
  res.json({
    success: true,
    message: 'Logout realizado com sucesso'
  });
});

// =====================================================
// ENDPOINT: RECUPERAÇÃO DE SENHA
// =====================================================

app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        error: 'E-mail é obrigatório'
      });
    }

    const user = users.find(u => u.email === email);

    if (!user) {
      // Não revelar se o email existe (segurança)
      return res.json({
        success: true,
        message: 'Se o e-mail existe, você receberá instruções de recuperação'
      });
    }

    // Gerar token temporário
    const resetToken = jwt.sign(
      { id: user.id, email: user.email, type: 'password-reset' },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Enviar email
    await sendEmail(
      email,
      user.name,
      'Recuperação de Senha - NazcaGestão',
      `Clique no link para recuperar sua senha: http://localhost:3000/reset-password?token=${resetToken}`
    );

    console.log(`📧 Email de recuperação enviado para ${email}`);

    res.json({
      success: true,
      message: 'Se o e-mail existe, você receberá instruções de recuperação'
    });

  } catch (error) {
    console.error('❌ Erro ao processar recuperação:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao processar solicitação',
      details: error.message
    });
  }
});

// =====================================================
// ENDPOINT: RESET DE SENHA
// =====================================================

app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { token, newPassword, confirmPassword } = req.body;

    if (!token || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        error: 'Faltam campos obrigatórios'
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        error: 'As senhas não correspondem'
      });
    }

    // Verificar token
    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return res.status(401).json({
        success: false,
        error: 'Token inválido ou expirado'
      });
    }

    if (decoded.type !== 'password-reset') {
      return res.status(401).json({
        success: false,
        error: 'Token inválido'
      });
    }

    // Encontrar usuário
    const user = users.find(u => u.id === decoded.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuário não encontrado'
      });
    }

    // Hash da nova senha
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    // Enviar email de confirmação
    await sendEmail(
      user.email,
      user.name,
      'Senha Resetada - NazcaGestão',
      `Sua senha foi alterada com sucesso. Se não foi você, entre em contato conosco.`
    );

    console.log(`✅ Senha resetada para ${user.email}`);

    res.json({
      success: true,
      message: 'Senha alterada com sucesso'
    });

  } catch (error) {
    console.error('❌ Erro ao resetar senha:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao resetar senha',
      details: error.message
    });
  }
});

// =====================================================
// ENDPOINTS EXISTENTES: NOTIFICAÇÕES
// =====================================================

app.post('/api/send-training-notification', async (req, res) => {
  try {
    const { email, name, popCode, popTitle, trainingDate, sector } = req.body;

    console.log('📧 Recebido:', { email, name, popCode, popTitle });

    if (!email || !name || !popCode || !popTitle) {
      return res.status(400).json({
        error: 'Faltam campos obrigatórios: email, name, popCode, popTitle'
      });
    }

    const templateParams = {
      to_email: email,
      to_name: name,
      subject: `Treinamento agendado: ${popCode}`,
      pop_code: popCode,
      pop_title: popTitle,
      sector: sector || 'Não especificado',
      training_date: trainingDate || 'A ser confirmado',
      message: `Novo treinamento agendado para ${popTitle} (${popCode})`
    };

    console.log('📤 Enviando com parâmetros:', templateParams);

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('✅ Email enviado com sucesso:', response);

    res.json({
      success: true,
      message: 'Email enviado com sucesso',
      status: response.status,
    });
  } catch (error) {
    console.error('❌ Erro ao enviar email:', error);
    res.status(500).json({
      error: 'Erro ao enviar email',
      details: error.message || JSON.stringify(error),
    });
  }
});

app.post('/api/send-pop-notification', async (req, res) => {
  try {
    const { emails, popCode, popTitle, sector, description } = req.body;

    console.log('📧 Recebido (POP):', { emails, popCode, popTitle });

    if (!emails || !Array.isArray(emails) || emails.length === 0 || !popCode || !popTitle) {
      return res.status(400).json({
        error: 'Faltam campos obrigatórios: emails (array), popCode, popTitle',
      });
    }

    let successCount = 0;
    const errors = [];

    for (const recipient of emails) {
      try {
        const email = recipient.email || recipient;

        const templateParams = {
          to_email: email,
          to_name: email.split('@')[0],
          subject: `Novo POP disponível: ${popCode}`,
          pop_code: popCode,
          pop_title: popTitle,
          sector: sector || 'Não especificado',
          description: description || 'Sem descrição',
          message: `Novo POP ${popTitle} (${popCode}) disponível para treinamento`
        };

        console.log(`📤 Enviando para ${email}...`);

        const response = await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams
        );

        successCount++;
        console.log(`✅ Email enviado para ${email}`);
      } catch (error) {
        console.error(`❌ Erro para ${recipient.email || recipient}:`, error.message);
        errors.push(`${recipient.email || recipient}: ${error.message}`);
      }
    }

    res.json({
      success: true,
      message: `Emails enviados para ${successCount} destinatários`,
      successCount,
      totalAttempted: emails.length,
      errors: errors.length > 0 ? errors : null,
    });
  } catch (error) {
    console.error('❌ Erro geral ao enviar emails:', error);
    res.status(500).json({
      error: 'Erro ao enviar emails',
      details: error.message || JSON.stringify(error),
    });
  }
});

// =====================================================
// ENDPOINT: SAÚDE
// =====================================================

app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    timestamp: new Date().toISOString(),
    users: users.length,
    environment: process.env.NODE_ENV || 'development'
  });
});

// =====================================================
// INICIAR SERVIDOR
// =====================================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor NazcaGestão executando em http://localhost:${PORT}`);
  console.log(`📧 EmailJS: ${EMAILJS_SERVICE_ID}`);
  console.log(`🔐 Autenticação JWT: ✓`);
  console.log(`✓ Pronto para operação!\n`);
});

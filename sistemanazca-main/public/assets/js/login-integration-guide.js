/* 
  GUIA DE INTEGRAÇÃO - Auth com Backend Node.js
  =====================================================
  
  Este arquivo contém exemplos de como integrar a página de login/cadastro
  com seu backend Express existente.
*/

// =====================================================
// 1. ADICIONAR ENDPOINTS DE AUTENTICAÇÃO AO SERVER.JS
// =====================================================

/*
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const emailjs = require('@emailjs/nodejs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || '7ANezqEtj72uToXkI';
const EMAILJS_PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY || '79Rh5_OIdQBzd9XUXw2QV';
const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID || 'service_98olkn6';
const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID || 'template_uda3rjr';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Inicializar EmailJS
emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY,
  privateKey: EMAILJS_PRIVATE_KEY
});

// =====================================================
// MOCK DATABASE - Substituir por DB real (MySQL, MongoDB, etc)
// =====================================================

const users = []; // Em produção, usar banco de dados real

// =====================================================
// ENDPOINT: REGISTRO DE USUÁRIO
// =====================================================

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, matricula, cargo, password, confirmPassword } = req.body;

    // Validação básica
    if (!name || !email || !matricula || !cargo || !password) {
      return res.status(400).json({
        error: 'Faltam campos obrigatórios'
      });
    }

    // Verificar se o email já existe
    if (users.some(u => u.email === email)) {
      return res.status(409).json({
        error: 'E-mail já cadastrado'
      });
    }

    // Verificar se a matrícula já existe
    if (users.some(u => u.matricula === matricula)) {
      return res.status(409).json({
        error: 'Matrícula já cadastrada'
      });
    }

    // Validar senhas
    if (password !== confirmPassword) {
      return res.status(400).json({
        error: 'As senhas não correspondem'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        error: 'Senha deve ter pelo menos 8 caracteres'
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
      ativo: true
    };

    users.push(user);

    // Enviar email de boas-vindas
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: email,
          to_name: name,
          subject: 'Bem-vindo ao NazcaGestão',
          message: `Olá ${name}! Sua conta foi criada com sucesso como ${cargo}.`
        }
      );
    } catch (emailError) {
      console.warn('Erro ao enviar email:', emailError);
    }

    // Criar token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, cargo: user.cargo },
      JWT_SECRET,
      { expiresIn: '7d' }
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
    console.error('Erro ao registrar:', error);
    res.status(500).json({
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

    // Validação
    if (!email || !password) {
      return res.status(400).json({
        error: 'E-mail e senha são obrigatórios'
      });
    }

    // Procurar usuário
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({
        error: 'E-mail ou senha incorretos'
      });
    }

    if (!user.ativo) {
      return res.status(403).json({
        error: 'Conta desativada'
      });
    }

    // Verificar senha
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        error: 'E-mail ou senha incorretos'
      });
    }

    // Criar token
    const token = jwt.sign(
      { id: user.id, email: user.email, cargo: user.cargo },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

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
    console.error('Erro ao fazer login:', error);
    res.status(500).json({
      error: 'Erro ao fazer login',
      details: error.message
    });
  }
});

// =====================================================
// ENDPOINT: VALIDAR TOKEN (Middleware)
// =====================================================

function validateToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      error: 'Token não fornecido'
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      error: 'Token inválido ou expirado'
    });
  }
}

// =====================================================
// ENDPOINT: RECUPERAR DADOS DO USUÁRIO
// =====================================================

app.get('/api/auth/me', validateToken, (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.id);

    if (!user) {
      return res.status(404).json({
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
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao recuperar dados',
      details: error.message
    });
  }
});

// =====================================================
// ENDPOINT: RECUPERAÇÃO DE SENHA
// =====================================================

app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        error: 'E-mail é obrigatório'
      });
    }

    const user = users.find(u => u.email === email);

    if (!user) {
      // Não revelar se o email existe ou não (segurança)
      return res.json({
        success: true,
        message: 'Se o e-mail existe, você receberá instruções de recuperação'
      });
    }

    // Gerar token temporário
    const resetToken = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Enviar email com link de recuperação
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: email,
          to_name: user.name,
          subject: 'Recuperar Senha - NazcaGestão',
          message: `Clique no link para recuperar sua senha: http://localhost:3000/reset-password?token=${resetToken}`
        }
      );
    } catch (emailError) {
      console.error('Erro ao enviar email:', emailError);
    }

    res.json({
      success: true,
      message: 'Se o e-mail existe, você receberá instruções de recuperação'
    });

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao processar solicitação',
      details: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
*/

// =====================================================
// 2. ATUALIZAR A PÁGINA AUTH.HTML COM INTEGRAÇÃO
// =====================================================

/*
// No arquivo auth.html, substituir os event listeners do formulário:

// LOGIN COM INTEGRAÇÃO
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      // Mostrar erro
      const errorElement = document.querySelector('#loginForm .error-message');
      if (errorElement) {
        errorElement.textContent = data.error;
        errorElement.classList.add('show');
      }
      return;
    }

    // Salvar token
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // Redirecionar
    alert('Login realizado com sucesso!');
    window.location.href = 'index.html';

  } catch (error) {
    console.error('Erro:', error);
    alert('Erro ao fazer login');
  }
});

// CADASTRO COM INTEGRAÇÃO
const registerForm = document.getElementById('registerForm');
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(registerForm);
  const data = {
    cargo: formData.get('cargo'),
    name: formData.get('name'),
    email: formData.get('email'),
    matricula: formData.get('matricula'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  };

  try {
    const response = await fetch('http://localhost:3000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.error);
      return;
    }

    // Salvar token
    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));

    // Mostrar sucesso
    const successMessage = document.getElementById('successMessage');
    successMessage.classList.add('show');

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);

  } catch (error) {
    console.error('Erro:', error);
    alert('Erro ao criar conta');
  }
});
*/

// =====================================================
// 3. PACKAGE.JSON - DEPENDÊNCIAS ADICIONAIS
// =====================================================

/*
{
  "name": "sistemanazca-backend",
  "version": "1.0.0",
  "description": "Backend do Sistema NazcaGestão com integração EmailJS",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "@emailjs/nodejs": "^5.0.2",
    "axios": "^1.6.0",
    "bcrypt": "^5.1.1",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.1.2",
    "nodemailer": "^8.0.7"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
*/

// =====================================================
// 4. .ENV - VARIÁVEIS DE AMBIENTE
// =====================================================

/*
EMAILJS_PUBLIC_KEY=seu-public-key
EMAILJS_PRIVATE_KEY=seu-private-key
EMAILJS_SERVICE_ID=seu-service-id
EMAILJS_TEMPLATE_ID=seu-template-id
JWT_SECRET=sua-chave-secreta-muito-segura
PORT=3000
*/

// =====================================================
// 5. FUNÇÕES UTILITÁRIAS PARA auth.html
// =====================================================

/*
// Adicionar ao final de auth.html antes do </script>

// Obter token do localStorage
function getAuthToken() {
  return localStorage.getItem('token');
}

// Obter usuário atual do localStorage
function getCurrentUser() {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

// Fazer logout
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'auth.html';
}

// Fazer requisição autenticada
async function authenticatedFetch(url, options = {}) {
  const token = getAuthToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return fetch(url, {
    ...options,
    headers,
  });
}

// Verificar se usuário está autenticado
function isAuthenticated() {
  return !!getAuthToken();
}

// Redirecionar se não autenticado
function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = 'auth.html';
  }
}

// Verificar permissão por cargo
function hasPermission(requiredCargo) {
  const user = getCurrentUser();
  return user && user.cargo === requiredCargo;
}

// Obter cargos do usuário
function getUserCargo() {
  const user = getCurrentUser();
  return user ? user.cargo : null;
}
*/

// =====================================================
// 6. EXEMPLO DE PROTEÇÃO DE PÁGINA
// =====================================================

/*
// No início de index.html:

<script>
  // Verificar autenticação
  function isAuthenticated() {
    return !!localStorage.getItem('token');
  }

  if (!isAuthenticated()) {
    window.location.href = 'auth.html';
  }

  // Obter dados do usuário
  const user = JSON.parse(localStorage.getItem('user'));
  console.log('Usuário logado:', user);
  
  // Personalizar a interface baseado no cargo
  const cargoElement = document.querySelector('[data-user-cargo]');
  if (cargoElement) {
    cargoElement.textContent = user.cargo;
  }
</script>
*/

// =====================================================
// 7. CONSULTAS MYSQL PARA TABELA DE USUÁRIOS
// =====================================================

/*
-- Tabela de usuários (adicionar ao banco de dados)
CREATE TABLE usuario (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    nome            VARCHAR(150)  NOT NULL,
    email           VARCHAR(150)  UNIQUE NOT NULL,
    matricula       VARCHAR(50)   UNIQUE NOT NULL,
    cargo           ENUM('operador', 'tecnico', 'qualidade', 'gerente', 'admin') NOT NULL,
    senha_hash      VARCHAR(255)  NOT NULL,
    ativo           BOOLEAN       NOT NULL DEFAULT TRUE,
    criado_em       TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ultimo_acesso   TIMESTAMP     DEFAULT NULL,
    FOREIGN KEY (cargo) REFERENCES cargo(id),
    INDEX (email),
    INDEX (matricula)
) ENGINE=InnoDB;

-- Tabela de sessões (opcional)
CREATE TABLE sessao_usuario (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id      INT           NOT NULL,
    token           VARCHAR(500)  NOT NULL,
    ip_address      VARCHAR(45),
    user_agent      TEXT,
    expira_em       TIMESTAMP     NOT NULL,
    criado_em       TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuario(id),
    INDEX (token),
    INDEX (expira_em)
) ENGINE=InnoDB;

-- Tabela de logs de acesso
CREATE TABLE log_acesso (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id      INT           NOT NULL,
    tipo_acesso     ENUM('login', 'logout', 'falha_login', 'criacao_conta') NOT NULL,
    ip_address      VARCHAR(45),
    timestamp       TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuario(id),
    INDEX (usuario_id),
    INDEX (timestamp)
) ENGINE=InnoDB;
*/

console.log('Guia de integração carregado com sucesso!');

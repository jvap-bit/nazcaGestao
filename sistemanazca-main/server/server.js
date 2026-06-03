const express = require('express');
const cors = require('cors');
const emailjs = require('@emailjs/nodejs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const EMAILJS_PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY || '7ANezqEtj72uToXkI';
const EMAILJS_PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY || '79Rh5_OIdQBzd9XUXw2QV';
const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID || 'service_98olkn6';
const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID || 'template_uda3rjr';

console.log('Inicializando EmailJS com:');
console.log('Public Key:', EMAILJS_PUBLIC_KEY ? '✓' : '✗');
console.log('Private Key:', EMAILJS_PRIVATE_KEY ? '✓' : '✗');
console.log('Service ID:', EMAILJS_SERVICE_ID);
console.log('Template ID:', EMAILJS_TEMPLATE_ID);

// Inicializar EmailJS ANTES de usar
emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY,
  privateKey: EMAILJS_PRIVATE_KEY
});

// Endpoint para enviar email de agendamento de treinamento
app.post('/api/send-training-notification', async (req, res) => {
  try {
    const { email, name, popCode, popTitle, trainingDate, sector } = req.body;

    console.log('📧 Recebido:', { email, name, popCode, popTitle });

    if (!email || !name || !popCode || !popTitle) {
      return res.status(400).json({
        error: 'Faltam campos obrigatórios: email, name, popCode, popTitle'
      });
    }

    // Parâmetros para o template - MANTER SIMPLES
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

    // Enviar email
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

// Endpoint para enviar email de POP disponível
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


// Endpoint de conformidade dos colaboradores
// Calcula obrig = conc + pend diretamente no servidor,
// nunca lê o campo obrig armazenado — ele é sempre derivado.
app.post('/api/colaboradores/conformidade', (req, res) => {
  try {
    const { colaboradores } = req.body;

    if (!Array.isArray(colaboradores) || colaboradores.length === 0) {
      return res.status(400).json({ error: 'Envie um array de colaboradores em { colaboradores: [...] }' });
    }

    const resultado = colaboradores.map((colab) => {
      const conc  = Number(colab.conc)  || 0;
      const pend  = Number(colab.pend)  || 0;
      const obrig = conc + pend;                          // regra central
      const pct   = obrig > 0 ? Math.round((conc / obrig) * 100) : 0;

      return {
        nome:        colab.nome  || '',
        cargo:       colab.cargo || '',
        setor:       colab.setor || '',
        conc,
        pend,
        obrig,                                            // sempre conc + pend
        conformidade_pct: pct,
      };
    });

    const totalObrig    = resultado.reduce((s, c) => s + c.obrig, 0);
    const totalConc     = resultado.reduce((s, c) => s + c.conc,  0);
    const conformidadeGeral = totalObrig > 0
      ? Math.round((totalConc / totalObrig) * 100)
      : 0;

    res.json({
      success: true,
      colaboradores: resultado,
      resumo: {
        total_colaboradores: resultado.length,
        total_obrig:         totalObrig,
        total_conc:          totalConc,
        total_pend:          resultado.reduce((s, c) => s + c.pend, 0),
        conformidade_geral_pct: conformidadeGeral,
      },
    });
  } catch (error) {
    console.error('Erro no cálculo de conformidade:', error);
    res.status(500).json({ error: 'Erro interno', details: error.message });
  }
});

// Endpoint de saúde
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor NazcaGestão executando em http://localhost:${PORT}`);
  console.log(`📧 EmailJS: service_98olkn6 / template_uda3rjr`);
  console.log(`✓ Pronto para enviar emails!\n`);
});


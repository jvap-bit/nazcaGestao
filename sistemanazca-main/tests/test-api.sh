#!/bin/bash
# Exemplos de teste da API com curl

# ============================================
# 1. Testar Saúde da API
# ============================================

echo "🔍 Testando saúde da API..."
curl -X GET http://localhost:3000/health \
  -H "Content-Type: application/json"

echo ""
echo ""

# ============================================
# 2. Enviar Email de Treinamento
# ============================================

echo "📧 Enviando email de treinamento..."
curl -X POST http://localhost:3000/api/send-training-notification \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao.silva@empresa.com",
    "name": "João Silva",
    "popCode": "POP-042",
    "popTitle": "Controle de pH em Linha",
    "trainingDate": "15/05/2026",
    "sector": "Qualidade"
  }'

echo ""
echo ""

# ============================================
# 3. Enviar Email de Novo POP
# ============================================

echo "📧 Enviando emails de novo POP..."
curl -X POST http://localhost:3000/api/send-pop-notification \
  -H "Content-Type: application/json" \
  -d '{
    "emails": [
      {
        "email": "operador1@empresa.com",
        "name": "Carlos Silva"
      },
      {
        "email": "operador2@empresa.com",
        "name": "Maria Santos"
      },
      {
        "email": "tecnico1@empresa.com",
        "name": "Roberto Melo"
      }
    ],
    "popCode": "POP-050",
    "popTitle": "Novo Procedimento de Análise",
    "sector": "Produção",
    "description": "Procedimento para análise de viscosidade em linha com equipamento novo"
  }'

echo ""
echo ""

# ============================================
# 4. Testar com Email Inválido (Erro esperado)
# ============================================

echo "❌ Testando com email inválido (erro esperado)..."
curl -X POST http://localhost:3000/api/send-training-notification \
  -H "Content-Type: application/json" \
  -d '{
    "email": "email-invalido",
    "name": "Teste",
    "popCode": "POP-001",
    "popTitle": "Teste"
  }'

echo ""
echo ""

# ============================================
# 5. Testar com Dados Faltando (Erro esperado)
# ============================================

echo "❌ Testando com dados faltando (erro esperado)..."
curl -X POST http://localhost:3000/api/send-training-notification \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Teste",
    "popCode": "POP-001"
  }'

echo ""
echo ""

# ============================================
# Como executar este script:
# ============================================

# Option 1: Salve como arquivo .sh e execute
# chmod +x test-api.sh
# ./test-api.sh

# Option 2: Copie e cole cada comando individualment no terminal

# Option 3: Use um cliente HTTP como Postman ou Insomnia

# ============================================
# Respostas Esperadas:
# ============================================

# Sucesso (200):
# {
#   "success": true,
#   "message": "Email enviado com sucesso",
#   "mailjetResponse": { ... }
# }

# Erro de Validação (400):
# {
#   "error": "Faltam campos obrigatórios: email, name, popCode, popTitle"
# }

# Erro na API (500):
# {
#   "error": "Erro ao enviar email",
#   "details": { ... }
# }

# ============================================
# Usando com Postman/Insomnia:
# ============================================

# 1. Crie novo request POST
# 2. URL: http://localhost:3000/api/send-training-notification
# 3. Headers:
#    Content-Type: application/json
# 4. Body (raw JSON):
#    {
#      "email": "teste@empresa.com",
#      "name": "Teste",
#      "popCode": "POP-001",
#      "popTitle": "Teste"
#    }
# 5. Send

# ============================================
# Usando com PowerShell (Windows):
# ============================================

# $body = @{
#     email = "teste@empresa.com"
#     name = "Teste"
#     popCode = "POP-001"
#     popTitle = "Teste"
# } | ConvertTo-Json
#
# $headers = @{
#     "Content-Type" = "application/json"
# }
#
# Invoke-WebRequest -Uri "http://localhost:3000/api/send-training-notification" `
#     -Method POST `
#     -Headers $headers `
#     -Body $body

# ============================================
# Variáveis de Ambiente (para reutilizar):
# ============================================

# export API_URL="http://localhost:3000"
# export MAILJET_EMAIL="seu-email@empresa.com"
#
# # Depois usar:
# curl -X POST $API_URL/api/send-training-notification \
#   -H "Content-Type: application/json" \
#   -d "{
#     \"email\": \"$MAILJET_EMAIL\",
#     \"name\": \"Teste\"
#   }"

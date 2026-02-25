<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1xSUz454wR6zbzLRC-Hr0vv4yJ0Bah1-P

## Configuração do Projeto

Este projeto utiliza MongoDB Atlas para o banco de dados, Google OAuth para autenticação e Resend para verificação de e-mail.

### Variáveis de Ambiente Necessárias

Crie um arquivo `.env` (ou configure no AI Studio) com as seguintes chaves:

- `MONGODB_URI`: Sua string de conexão do MongoDB Atlas.
- `GOOGLE_CLIENT_ID`: ID do cliente do Google Cloud Console.
- `GOOGLE_CLIENT_SECRET`: Segredo do cliente do Google Cloud Console.
- `RESEND_API_KEY`: Chave de API do Resend para envio de e-mails.
- `SESSION_SECRET`: Uma string aleatória para assinar os tokens de sessão.
- `APP_URL`: A URL base do seu aplicativo (ex: `https://seu-app.run.app`).

### Configuração do Google OAuth

1. Vá para o [Google Cloud Console](https://console.cloud.google.com/).
2. Crie um novo projeto ou selecione um existente.
3. Vá em "APIs e Serviços" > "Credenciais".
4. Crie uma "ID do cliente OAuth" (Tipo: Aplicativo da Web).
5. Adicione as seguintes URLs de redirecionamento:
   - `https://ais-dev-hjsrbn7fmtilg5u7r2uo7n-81195323747.us-east1.run.app/auth/google/callback`
   - `https://ais-pre-hjsrbn7fmtilg5u7r2uo7n-81195323747.us-east1.run.app/auth/google/callback`
6. Copie o Client ID e Client Secret para o seu `.env`.

### Execução Local

1. Instale as dependências: `npm install`
2. Configure o arquivo `.env`
3. Inicie o servidor: `npm run dev`

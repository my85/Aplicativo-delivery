# Guia de Deploy - Cantinho da Pizza

## 📋 Pré-requisitos

- Node.js 18+ instalado
- pnpm instalado (`npm install -g pnpm`)
- Acesso ao servidor/hosting

## 🚀 Build para Produção

### 1. Instalar Dependências

```bash
pnpm install
```

### 2. Configurar Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
VITE_WHATSAPP_NUMBER=5511999999999  # Seu número do WhatsApp
VITE_API_URL=https://api.cantinhodapizza.com  # URL do backend (quando disponível)
```

### 3. Build da Aplicação

```bash
pnpm build
```

Os arquivos otimizados estarão na pasta `dist/`.

## 🌐 Opções de Hospedagem

### Vercel (Recomendado para React)

1. Instale o Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Netlify

1. Conecte seu repositório ao Netlify
2. Configure:
   - Build command: `pnpm build`
   - Publish directory: `dist`
3. Deploy automático a cada push

### Servidor Próprio (nginx)

1. Copie a pasta `dist/` para seu servidor
2. Configure nginx:

```nginx
server {
    listen 80;
    server_name cantinhodapizza.com;
    root /var/www/cantinho-da-pizza/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache estático
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Compressão
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

3. Restart nginx:
```bash
sudo systemctl restart nginx
```

## 🔌 Integração com Backend Python

### Configuração da API

No arquivo `.env`:

```env
VITE_API_URL=http://localhost:8000
```

### Endpoints Esperados

A aplicação espera os seguintes endpoints no backend:

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/reset-password
POST /api/orders
GET /api/pizzas
GET /api/ingredients
```

### Exemplo de Integração

Substitua as chamadas localStorage nos arquivos de contexto:

```typescript
// Antes (localStorage)
const users = JSON.parse(localStorage.getItem("users") || "[]");

// Depois (API)
const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
```

## 📱 PWA (Progressive Web App)

Para transformar em PWA:

1. Instale vite-plugin-pwa:
```bash
pnpm add -D vite-plugin-pwa
```

2. Configure em `vite.config.ts`:
```typescript
import { VitePWA } from 'vite-plugin-pwa';

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Cantinho da Pizza',
        short_name: 'Cantinho',
        description: 'Delivery de Pizza Premium',
        theme_color: '#8B4513',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
}
```

## 🔒 Segurança

### Headers de Segurança (nginx)

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
```

### HTTPS (Let's Encrypt)

```bash
sudo certbot --nginx -d cantinhodapizza.com -d www.cantinhodapizza.com
```

## 📊 Analytics

### Google Analytics

Adicione ao `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🐛 Troubleshooting

### Problema: Rotas não funcionam após deploy

**Solução**: Configure redirects para SPA

**Vercel** (`vercel.json`):
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

**Netlify** (`netlify.toml`):
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Problema: Imagens não carregam

**Solução**: Verifique os caminhos das imagens no build

## 📞 Suporte

Para questões sobre o deploy, consulte a documentação ou abra uma issue no repositório.

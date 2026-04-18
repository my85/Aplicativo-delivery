# Integração com Backend Python - Cantinho da Pizza

Este documento descreve como integrar o frontend React com o backend Python.

## 📋 Estrutura de API Esperada

### Autenticação

#### POST /api/auth/register
Registro de novo usuário

**Request:**
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@email.com"
  },
  "token": "jwt_token_here"
}
```

**Response (400):**
```json
{
  "success": false,
  "error": "Email já cadastrado"
}
```

#### POST /api/auth/login
Login de usuário

**Request:**
```json
{
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "name": "João Silva",
    "email": "joao@email.com"
  },
  "token": "jwt_token_here"
}
```

**Response (401):**
```json
{
  "success": false,
  "error": "Credenciais inválidas"
}
```

#### POST /api/auth/reset-password
Recuperação de senha

**Request:**
```json
{
  "email": "joao@email.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Email de recuperação enviado"
}
```

### Cardápio

#### GET /api/pizzas
Lista todas as pizzas disponíveis

**Response (200):**
```json
{
  "pizzas": [
    {
      "id": "1",
      "name": "Pizza Mussarella",
      "description": "Molho de tomate, Mussarella, orégano",
      "price": 15.00,
      "image_url": "https://url-da-imagem.com/mussarella.jpg",
      "available": true
    },
    {
      "id": "2",
      "name": "Pizza Calabresa",
      "description": "Molho de tomate e cebola, mussarella, calabresa, orégano",
      "price": 15.00,
      "image_url": "https://url-da-imagem.com/calabresa.jpg",
      "available": true
    }
  ]
}
```

#### GET /api/ingredients
Lista ingredientes extras disponíveis

**Response (200):**
```json
{
  "ingredients": [
    {
      "id": "1",
      "name": "Queijo Extra",
      "price": 2.00,
      "available": true
    },
    {
      "id": "2",
      "name": "Molho de Tomate",
      "price": 1.00,
      "available": true
    }
  ]
}
```

### Pedidos

#### POST /api/orders
Criar novo pedido

**Request:**
```json
{
  "user_id": "uuid",
  "pizza_id": "1",
  "extra_ingredients": ["1", "3"],
  "delivery_address": "Rua ABC, 123, Bairro XYZ",
  "payment_method": "Dinheiro",
  "total": 20.00,
  "notes": "Sem cebola"
}
```

**Response (201):**
```json
{
  "success": true,
  "order": {
    "id": "order_uuid",
    "status": "pending",
    "estimated_time": "30-45 minutos",
    "total": 20.00,
    "created_at": "2024-01-01T12:00:00Z"
  }
}
```

#### GET /api/orders/:user_id
Lista pedidos do usuário

**Response (200):**
```json
{
  "orders": [
    {
      "id": "order_uuid",
      "status": "delivered",
      "total": 20.00,
      "created_at": "2024-01-01T12:00:00Z",
      "items": [...]
    }
  ]
}
```

#### GET /api/orders/:order_id/status
Status de um pedido específico

**Response (200):**
```json
{
  "order_id": "order_uuid",
  "status": "in_preparation",
  "estimated_time": "25 minutos",
  "updated_at": "2024-01-01T12:15:00Z"
}
```

## 🔌 Implementação no Frontend

### 1. Criar Serviço de API

Crie `src/app/services/api.ts`:

```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem('auth_token');
    
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Erro na requisição');
    }

    return response.json();
  }

  // Autenticação
  async login(email: string, password: string) {
    const data = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }
    
    return data;
  }

  async register(name: string, email: string, password: string) {
    const data = await this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }
    
    return data;
  }

  async resetPassword(email: string) {
    return this.request('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  // Cardápio
  async getPizzas() {
    return this.request('/api/pizzas');
  }

  async getIngredients() {
    return this.request('/api/ingredients');
  }

  // Pedidos
  async createOrder(orderData: any) {
    return this.request('/api/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getOrders(userId: string) {
    return this.request(`/api/orders/${userId}`);
  }

  async getOrderStatus(orderId: string) {
    return this.request(`/api/orders/${orderId}/status`);
  }
}

export const api = new ApiService();
```

### 2. Atualizar AuthContext

```typescript
import { api } from '../services/api';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const data = await api.login(email, password);
      setUser(data.user);
      return true;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (
    email: string,
    password: string,
    name: string
  ): Promise<boolean> => {
    try {
      const data = await api.register(name, email, password);
      setUser(data.user);
      return true;
    } catch (error) {
      console.error('Register error:', error);
      return false;
    }
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    try {
      await api.resetPassword(email);
      return true;
    } catch (error) {
      console.error('Reset password error:', error);
      return false;
    }
  };

  // ... resto do código
}
```

### 3. Atualizar Orders Component

```typescript
import { useState, useEffect } from 'react';
import { api } from '../services/api';

export function Orders() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPizzas();
  }, []);

  const loadPizzas = async () => {
    try {
      const data = await api.getPizzas();
      setPizzas(data.pizzas);
    } catch (error) {
      console.error('Error loading pizzas:', error);
    } finally {
      setLoading(false);
    }
  };

  // ... resto do código
}
```

## 🔐 Segurança

### CORS no Backend Python (FastAPI exemplo)

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://cantinhodapizza.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### JWT Token

O backend deve:
1. Gerar JWT token no login/registro
2. Validar token em rotas protegidas
3. Incluir informações do usuário no token
4. Definir tempo de expiração adequado

### Validação de Dados

O backend deve validar:
- Email no formato correto
- Senha com mínimo de caracteres
- Campos obrigatórios
- IDs de pizzas e ingredientes válidos
- Valores monetários corretos

## 📱 WebSocket (Opcional)

Para atualização em tempo real do status do pedido:

```typescript
// Frontend
const ws = new WebSocket(`ws://localhost:8000/ws/orders/${orderId}`);

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  updateOrderStatus(data.status);
};
```

```python
# Backend (FastAPI)
from fastapi import WebSocket

@app.websocket("/ws/orders/{order_id}")
async def websocket_endpoint(websocket: WebSocket, order_id: str):
    await websocket.accept()
    while True:
        # Enviar atualizações do status
        await websocket.send_json({
            "status": get_order_status(order_id)
        })
        await asyncio.sleep(30)  # A cada 30 segundos
```

## 🧪 Testes

### Teste Manual com Thunder Client / Postman

1. Teste cada endpoint individualmente
2. Verifique respostas de sucesso e erro
3. Valide autenticação e autorização
4. Teste com dados inválidos

### Mock Server (Desenvolvimento)

Use json-server para mock enquanto desenvolve:

```bash
npm install -g json-server
json-server --watch db.json --port 8000
```

## 📝 Checklist de Integração

- [ ] Backend Python configurado e rodando
- [ ] CORS configurado corretamente
- [ ] Endpoints implementados conforme spec
- [ ] JWT implementado e funcionando
- [ ] Variáveis de ambiente configuradas (.env)
- [ ] Serviço de API criado no frontend
- [ ] AuthContext atualizado para usar API
- [ ] OrderContext atualizado para usar API
- [ ] Tratamento de erros implementado
- [ ] Loading states implementados
- [ ] Testes manuais realizados
- [ ] Deploy do backend configurado
- [ ] URLs de produção configuradas

## 🆘 Troubleshooting

### Erro de CORS
- Verificar configuração de CORS no backend
- Verificar origem permitida
- Verificar headers permitidos

### Token Inválido
- Verificar se token está sendo enviado
- Verificar formato do header Authorization
- Verificar se token não expirou

### Erro 500
- Verificar logs do backend
- Verificar validação de dados
- Verificar conexão com banco de dados

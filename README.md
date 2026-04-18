# Cantinho da Pizza - Aplicação de Delivery Mobile

Aplicação de delivery profissional para pizzaria, desenvolvida com React, TypeScript, Tailwind CSS e Motion.

## 🍕 Características

- **Design Elegante**: Interface premium com cores do logo (marrom e dourado)
- **Autenticação Completa**: Login, registro e recuperação de senha
- **Animações Suaves**: Experiência visual atraente com Motion/Framer Motion
- **Responsivo**: Otimizado para todos os dispositivos móveis
- **Fluxo Completo de Pedido**: Da seleção da pizza até a confirmação

## 🚀 Estrutura da Aplicação

### Telas Implementadas

1. **Splash Screen** - Animação de abertura chamativa
2. **Login** - Autenticação de usuários
3. **Registro** - Cadastro de novos usuários
4. **Recuperação de Senha** - Reset de senha no próprio app
5. **Home** - Tela inicial com ações principais
6. **Pedidos** - Catálogo de pizzas disponíveis
7. **Confirmação de Ingredientes** - Pergunta se deseja adicionar extras
8. **Seleção de Ingredientes** - Escolha de ingredientes adicionais
9. **Resumo do Pedido** - Revisão completa antes do pagamento
10. **Forma de Pagamento** - Seleção do método (pagamento na entrega)
11. **Pedido Completo** - Confirmação final do pedido

### Pizzas Disponíveis

- **Pizza Mussarella** - Molho de tomate, Mussarella, orégano (15€)
- **Pizza Calabresa** - Molho de tomate e cebola, mussarella, calabresa, orégano (15€)
- **Pizza Carne** - Molho de tomate, carne, orégano, queijo mussarella (15€)
- **Pizza Frango** - Massa, molho de tomate, calabresa, catupiry (15€)

### Ingredientes Extras

- Queijo (+2€)
- Molho de Tomate (+1€)
- Cheddar (+3€)
- Bacon (+3€)
- Calabresa (+2€)

## 🎨 Paleta de Cores

- **Marrom Principal**: `#8B4513` - Cor primária do logo
- **Dourado/Amarelo**: `#FFB800` - Cor de destaque
- **Verde Confirmação**: `#2e7d32` - Botões de ação positiva
- **Vermelho**: `#DC143C` - Ações destrutivas
- **Background**: `#f5f5f0` - Fundo suave

## 🔧 Tecnologias Utilizadas

- **React** - Biblioteca para construção da UI
- **TypeScript** - Tipagem estática
- **React Router** - Navegação entre telas
- **Motion (Framer Motion)** - Animações suaves
- **Tailwind CSS v4** - Estilização
- **Context API** - Gerenciamento de estado (Auth e Order)

## 📱 Funcionalidades

### Autenticação
- Sistema de cadastro com validação
- Login seguro
- Recuperação de senha
- Armazenamento local (localStorage)

### Pedidos
- Seleção de pizza
- Customização com ingredientes extras
- Cálculo automático do total
- Endereço de entrega
- Múltiplas formas de pagamento

### Experiência do Usuário
- Animações suaves em todas as transições
- Feedback visual em todas as ações
- Interface intuitiva e profissional
- Botão direto para WhatsApp do atendente
- Otimizado para performance mobile

## 🎯 Regras de Negócio

1. ✅ Animação de abertura ao iniciar
2. ✅ Logo inalterado conforme fornecido
3. ✅ Cores relacionadas ao logo
4. ✅ Pagamentos apenas na entrega
5. ✅ Necessário ter conta cadastrada
6. ✅ Recuperação de senha no app
7. ✅ Botão "Falar com Atendente" redireciona para WhatsApp
8. ✅ Sabores fixos conforme especificado
9. ✅ Responsivo para qualquer dispositivo móvel
10. ✅ Aplicação otimizada

## 🔄 Fluxo da Aplicação

```
Splash Screen → Login → Home → Pedidos → Confirmação Ingredientes → 
Seleção Ingredientes (opcional) → Resumo → Pagamento → Confirmação Final
```

## 💡 Como Usar

### Para Testar
1. Ao abrir, aguarde a splash screen (3 segundos)
2. Faça o cadastro de uma nova conta
3. Faça login com as credenciais criadas
4. Navegue pelo fluxo de pedido completo
5. Use "Falar com Atendente" para abrir WhatsApp

### Dados de Teste
Como a autenticação é local (localStorage), você precisa criar uma conta na primeira vez.

## 🎨 Design System

A aplicação segue um design system profissional e elegante:

- **Tipografia**: Fonte padrão do sistema, com pesos 400 e 500
- **Espaçamento**: Grid consistente baseado em 4px
- **Border Radius**: 0.5rem para suavidade
- **Sombras**: Customizadas com tons de marrom
- **Animações**: Transições de 0.3s com easing suave

## 📦 Estrutura de Pastas

```
src/
├── app/
│   ├── components/      # Componentes de tela
│   ├── context/         # Context API (Auth, Order)
│   ├── routes.tsx       # Configuração de rotas
│   └── App.tsx         # Componente principal
├── imports/            # Imagens do protótipo
└── styles/            # Estilos globais e tema
```

## 🚀 Próximos Passos (Integração Backend)

Quando integrar com o backend Python:

1. Substituir chamadas localStorage por API calls
2. Implementar autenticação JWT
3. Conectar endpoints de pedidos
4. Adicionar sistema de notificações
5. Implementar tracking de pedidos em tempo real
6. Adicionar histórico de pedidos

## 📝 Notas

- Todos os pagamentos são na entrega (conforme especificado)
- As imagens das pizzas podem ser substituídas por fotos reais
- O número do WhatsApp está mockado (5511999999999)
- Sistema de autenticação é local para demonstração

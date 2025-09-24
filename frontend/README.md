# 🌤️ Weather Control - Frontend

<div align="center">
  <img src="https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React Version" />
  <img src="https://img.shields.io/badge/Vite-7.1.6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite Version" />
  <img src="https://img.shields.io/badge/Material--UI-7.3.2-0081CB?style=for-the-badge&logo=mui&logoColor=white" alt="Material-UI Version" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</div>

## 📋 Sobre o Projeto

O **Weather Control Frontend** é uma aplicação React moderna que permite aos usuários visualizar previsões do tempo baseadas em sua localização atual ou em buscas por cidade/país. A aplicação oferece uma interface intuitiva e responsiva para gerenciar informações climáticas em tempo real.

## ✨ Funcionalidades

### 🔐 **Autenticação**
- **Registro de usuários** com validação de email e senha
- **Login seguro** com JWT (JSON Web Tokens)
- **Proteção de rotas** - apenas usuários autenticados podem acessar
- **Persistência de sessão** com localStorage
- **Logout** com limpeza de dados

### 🌤️ **Previsão do Tempo**
- **Busca automática** baseada na geolocalização do usuário
- **Busca manual** por cidade ou país
- **Dados em tempo real** da OpenWeatherMap API
- **Previsão de 5 dias** com detalhes completos
- **Ícones climáticos** dinâmicos
- **Informações detalhadas**: temperatura, umidade, velocidade do vento, pressão

### 📍 **Geolocalização**
- **Detecção automática** da localização atual
- **Geocoding reverso** (coordenadas → nome da cidade)
- **Tratamento de erros** para permissões negadas
- **Fallback** para busca manual em caso de erro

### 📚 **Histórico de Buscas**
- **Armazenamento** das últimas 5 buscas por usuário
- **Exibição visual** em cards interativos
- **Clique para refazer** busca anterior
- **Scroll automático** para o topo ao clicar
- **Limpeza de histórico** (funcionalidade futura)

### 🎨 **Interface do Usuário**
- **Design responsivo** com Material-UI
- **Tema moderno** e intuitivo
- **Loading states** em todas as operações
- **Tratamento de erros** com mensagens amigáveis
- **Validação de formulários** em tempo real

## 🛠️ Tecnologias Utilizadas

### **Core**
- **React 19.1.1** - Biblioteca principal para UI
- **JavaScript ES6+** - Linguagem de programação
- **Vite 7.1.6** - Build tool e dev server

### **UI/UX**
- **Material-UI 7.3.2** - Componentes de interface
- **@emotion/react** - CSS-in-JS styling
- **@emotion/styled** - Styled components

### **Roteamento e Estado**
- **React Router DOM 7.9.1** - Roteamento de páginas
- **React Context API** - Gerenciamento de estado global
- **Custom Hooks** - Lógica reutilizável

### **HTTP e APIs**
- **Axios 1.12.2** - Cliente HTTP para APIs
- **Interceptors** - Interceptação automática de requests

### **Desenvolvimento**
- **ESLint 9.35.0** - Linting de código
- **Vite Plugin React** - Plugin para React no Vite

## 🚀 Como Instalar e Executar

## 🐳 **Execução com Docker (Recomendado)**

### **1. Usando Docker Compose**
```bash
# Na raiz do projeto (onde está o docker-compose.yml)
docker-compose up -d

# Para desenvolvimento
docker-compose -f docker-compose.dev.yml up -d
```

### **2. Usando Dockerfile individual**
```bash
# Build da imagem
docker build -t weather-control-frontend .

# Executar container
docker run -p 80:80 weather-control-frontend
```

## 🔧 **Execução Manual (Sem Docker)**

### **Pré-requisitos**
- **Node.js** (versão 16 ou superior)
- **npm** ou **yarn**
- **Backend** do Weather Control rodando na porta 5001

### **1. Instalação das Dependências**
```bash
# Navegar para o diretório do frontend
cd frontend

# Instalar dependências
npm install
# ou
yarn install
```

### **2. Configuração do Ambiente**
Crie um arquivo `.env` na raiz do frontend (opcional, pois as URLs estão hardcoded):
```env
VITE_API_URL=http://localhost:5001/api
```

### **3. Executar em Modo de Desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

A aplicação estará disponível em: **http://localhost:5173**

### **4. Build para Produção**
```bash
npm run build
# ou
yarn build
```

### **5. Preview da Build**
```bash
npm run preview
# ou
yarn preview
```

## 📁 Estrutura do Projeto

```
frontend/
├── public/                 # Arquivos estáticos
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── CurrentWeather.jsx
│   │   ├── Layout.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── SearchBar.jsx
│   │   └── SearchHistory.jsx
│   ├── contexts/           # Context API para estado global
│   │   └── AuthContext.jsx
│   ├── hooks/              # Custom hooks
│   │   └── useGeolocation.js
│   ├── pages/              # Páginas da aplicação
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── services/           # Serviços e APIs
│   │   └── api.js
│   ├── App.jsx             # Componente principal
│   ├── main.jsx            # Ponto de entrada
│   └── index.css           # Estilos globais
├── package.json            # Dependências e scripts
├── vite.config.js          # Configuração do Vite
└── README.md               # Este arquivo
```

## 🔧 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria build de produção |
| `npm run preview` | Preview da build de produção |
| `npm run lint` | Executa o linter ESLint |

## 🌐 Integração com Backend

### **Endpoints Utilizados**
- `POST /api/auth/register` - Registro de usuário
- `POST /api/auth/login` - Login de usuário
- `GET /api/auth/me` - Dados do usuário atual
- `GET /api/weather/:city` - Dados climáticos por cidade
- `GET /api/weather/forecast/:city` - Previsão de 5 dias
- `GET /api/geocoding/reverse` - Geocoding reverso
- `POST /api/search-history` - Salvar busca no histórico
- `GET /api/search-history` - Obter histórico de buscas
- `DELETE /api/search-history` - Limpar histórico

### **Autenticação**
- **JWT Token** armazenado no localStorage
- **Interceptor Axios** para incluir token automaticamente
- **Proteção de rotas** com ProtectedRoute component

## 🎯 Funcionalidades Detalhadas

### **Dashboard Principal**
- **Geolocalização automática** ao carregar a página
- **Busca manual** por cidade ou país
- **Exibição de dados climáticos** em tempo real
- **Histórico de buscas** interativo
- **Tratamento de erros** robusto

### **Sistema de Autenticação**
- **Validação de email** com regex
- **Validação de senha** (mínimo 6 caracteres)
- **Estados de loading** durante operações
- **Mensagens de erro** amigáveis
- **Redirecionamento automático** após login

### **Geolocalização**
- **Permissão do usuário** para acessar localização
- **Tratamento de erros** específicos por tipo
- **Fallback** para busca manual
- **Loading states** durante detecção

## 🐛 Tratamento de Erros

### **Tipos de Erro Tratados**
- **Erro de rede** - Conexão com backend
- **Erro de autenticação** - Token inválido/expirado
- **Erro de geolocalização** - Permissão negada/indisponível
- **Erro de API** - Cidade não encontrada
- **Erro de validação** - Dados de formulário inválidos

### **Feedback Visual**
- **Snackbars** para mensagens temporárias
- **Alerts** para erros importantes
- **Loading spinners** durante operações
- **Estados de erro** em componentes

## 🔒 Segurança

### **Medidas Implementadas**
- **JWT Token** para autenticação
- **Validação de entrada** no frontend
- **Sanitização** de dados de formulário
- **Proteção de rotas** sensíveis
- **Limpeza de dados** no logout

## 📱 Responsividade

### **Breakpoints Suportados**
- **Mobile** - < 600px
- **Tablet** - 600px - 960px
- **Desktop** - > 960px

### **Componentes Responsivos**
- **Layout** adaptável
- **Cards** de clima responsivos
- **Formulários** otimizados para mobile
- **Navegação** touch-friendly

## 🚀 Performance

### **Otimizações Implementadas**
- **Lazy loading** de componentes
- **Memoização** de dados climáticos
- **Debounce** em buscas
- **Cache** de requisições HTTP
- **Bundle splitting** automático

## 🧪 Testes

### **Estratégia de Testes**
- **Testes unitários** para hooks customizados
- **Testes de integração** para componentes
- **Testes E2E** para fluxos completos (futuro)

### **Executar Testes**
```bash
# Testes unitários
npm run test

# Testes em modo watch
npm run test:watch

# Coverage
npm run test:coverage
```

## 🤝 Contribuição

### **Como Contribuir**
1. **Fork** o repositório
2. **Crie** uma branch para sua feature
3. **Commit** suas mudanças
4. **Push** para a branch
5. **Abra** um Pull Request

### **Padrões de Código**
- **ESLint** configurado
- **Prettier** para formatação
- **Conventional Commits** para mensagens
- **Componentes funcionais** com hooks

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

**Weather Control Team** - Desenvolvido para demonstrar habilidades em React e desenvolvimento frontend moderno.

---

<div align="center">
  <p>React + Vite + Material-UI + Axios</p>
  <p>Weather Control Frontend - 2025</p>
</div>
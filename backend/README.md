# 🌤️ Weather Control - Backend

<div align="center">
  <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js Version" />
  <img src="https://img.shields.io/badge/Express-5.1.0-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express Version" />
  <img src="https://img.shields.io/badge/PostgreSQL-15+-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Sequelize-6.37.7-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white" alt="Sequelize" />
  <img src="https://img.shields.io/badge/Jest-30.1.3-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest" />
</div>

## 📋 Sobre o Projeto

O **Weather Control Backend** é uma API REST robusta construída com Node.js e Express que fornece serviços de previsão do tempo, autenticação de usuários e gerenciamento de histórico de buscas. A API integra-se com a OpenWeatherMap para fornecer dados climáticos em tempo real e oferece funcionalidades completas de autenticação JWT.

## ✨ Funcionalidades

### 🔐 **Sistema de Autenticação**
- **Registro de usuários** com validação de email único
- **Login seguro** com JWT (JSON Web Tokens)
- **Criptografia de senhas** com bcryptjs
- **Middleware de autenticação** para proteger rotas
- **Validação de dados** de entrada
- **Rate limiting** para prevenir ataques de força bruta

### 🌤️ **API de Clima**
- **Integração com OpenWeatherMap** para dados em tempo real
- **Busca por cidade ou país** com suporte internacional
- **Previsão de 5 dias** com dados detalhados
- **Cache inteligente** para otimizar performance
- **Tratamento de erros** robusto
- **Suporte a múltiplos idiomas** (português brasileiro)

### 📍 **Geocoding**
- **Geocoding reverso** (coordenadas → nome da cidade)
- **Integração com OpenWeatherMap** Geocoding API
- **Cache de resultados** para otimizar performance
- **Tratamento de erros** de localização

### 📚 **Histórico de Buscas**
- **Armazenamento** das últimas 5 buscas por usuário
- **Prevenção de duplicatas** por cidade/país
- **Atualização automática** de dados existentes
- **Limpeza automática** de entradas antigas
- **API RESTful** para gerenciamento completo

### ⚡ **Performance e Segurança**
- **Cache em memória** para dados climáticos
- **Rate limiting** por tipo de endpoint
- **Validação de entrada** rigorosa
- **Sanitização** de dados
- **Headers de segurança** configurados
- **Logging** de operações importantes

## 🛠️ Tecnologias Utilizadas

### **Core**
- **Node.js 18+** - Runtime JavaScript
- **Express 5.1.0** - Framework web
- **JavaScript ES6+** - Linguagem de programação

### **Banco de Dados**
- **PostgreSQL 15+** - Banco de dados relacional
- **Sequelize 6.37.7** - ORM para Node.js
- **pg 8.16.3** - Driver PostgreSQL

### **Autenticação e Segurança**
- **jsonwebtoken 9.0.2** - Geração e verificação de JWT
- **bcryptjs 3.0.2** - Criptografia de senhas
- **express-rate-limit 8.1.0** - Rate limiting

### **APIs Externas**
- **axios 1.12.2** - Cliente HTTP
- **OpenWeatherMap API** - Dados climáticos
- **Nominatim API** - Geocoding reverso

### **Desenvolvimento e Testes**
- **Jest 30.1.3** - Framework de testes
- **Supertest 7.1.4** - Testes de API
- **nodemon 3.1.10** - Desenvolvimento

### **Utilitários**
- **dotenv 17.2.2** - Gerenciamento de variáveis de ambiente
- **cors 2.8.5** - Cross-Origin Resource Sharing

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
docker build -t weather-control-backend .

# Executar container
docker run -p 5001:5001 \
  -e DB_NAME=weathercontrol \
  -e DB_USER=postgres \
  -e DB_PASSWORD=sua_senha \
  -e DB_HOST=host.docker.internal \
  -e JWT_SECRET=seu_jwt_secret \
  -e OPENWEATHER_API_KEY=sua_chave_api \
  weather-control-backend
```

## 🔧 **Execução Manual (Sem Docker)**

### **Pré-requisitos**
- **Node.js** (versão 18 ou superior)
- **PostgreSQL** (versão 15 ou superior)
- **npm** ou **yarn**

### **1. Instalação das Dependências**
```bash
# Navegar para o diretório do backend
cd backend

# Instalar dependências
npm install
# ou
yarn install
```

### **2. Configuração do Banco de Dados**
```sql
-- Conectar ao PostgreSQL e criar o banco
CREATE DATABASE weathercontrol;
```

### **3. Configuração do Ambiente**
Crie um arquivo `.env` na raiz do backend:
```env
# Banco de Dados
DB_NAME=weathercontrol
DB_USER=postgres
DB_PASSWORD=minhasenha123
DB_HOST=localhost
DB_PORT=5432
DB_DIALECT=postgres

# JWT
JWT_SECRET=meu_jwt_secret_super_seguro_aqui_123456

# OpenWeatherMap API
OPENWEATHER_API_KEY=sua_chave_da_api_openweathermap

# Servidor
PORT=5001
NODE_ENV=development
```

### **4. Sincronização do Banco de Dados**
```bash
# Criar tabelas no banco
npm run sync-db
# ou
yarn sync-db
```

### **5. Executar em Modo de Desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

A API estará disponível em: **http://localhost:5001**

### **6. Executar em Modo de Produção**
```bash
npm start
# ou
yarn start
```

### **7. Executar Testes**
```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com coverage
npm run test:coverage
```

## 📁 Estrutura do Projeto

```
backend/
├── config/                 # Configurações
│   └── db.js              # Configuração do banco de dados
├── controllers/            # Controladores (lógica de negócio)
│   ├── authController.js   # Autenticação de usuários
│   ├── geocodingController.js # Geocoding reverso
│   ├── searchHistoryController.js # Histórico de buscas
│   ├── testController.js   # Testes de API
│   └── weatherController.js # Dados climáticos
├── middleware/             # Middlewares personalizados
│   ├── auth.js            # Middleware de autenticação
│   ├── cache.js           # Sistema de cache
│   └── rateLimiter.js     # Rate limiting
├── models/                 # Modelos do banco de dados
│   ├── SearchHistory.js   # Modelo do histórico
│   └── User.js            # Modelo do usuário
├── routes/                 # Rotas da API
│   ├── authRoutes.js      # Rotas de autenticação
│   ├── geocodingRoutes.js # Rotas de geocoding
│   ├── searchHistoryRoutes.js # Rotas do histórico
│   ├── testRoutes.js      # Rotas de teste
│   └── weatherRoutes.js   # Rotas climáticas
├── services/               # Serviços externos
│   ├── geocodingService.js # Serviço de geocoding
│   └── weatherService.js  # Serviço climático
├── scripts/                # Scripts utilitários
│   └── syncDatabase.js    # Sincronização do banco
├── tests/                  # Testes
│   └── basic.test.js      # Testes básicos
├── index.js               # Ponto de entrada da aplicação
├── package.json           # Dependências e scripts
├── jest.config.js         # Configuração do Jest
└── README.md              # Este arquivo
```

## 🔌 Endpoints da API

### **🔐 Autenticação**
| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `POST` | `/api/auth/register` | Registrar novo usuário | ❌ |
| `POST` | `/api/auth/login` | Fazer login | ❌ |
| `GET` | `/api/auth/me` | Dados do usuário atual | ✅ |

### **🌤️ Clima**
| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `GET` | `/api/weather/:city` | Dados climáticos por cidade | ❌ |
| `GET` | `/api/weather/forecast/:city` | Previsão de 5 dias | ❌ |

### **📍 Geocoding**
| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `GET` | `/api/geocoding/reverse` | Geocoding reverso | ❌ |

### **📚 Histórico de Buscas**
| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `POST` | `/api/search-history` | Salvar busca no histórico | ✅ |
| `GET` | `/api/search-history` | Obter histórico do usuário | ✅ |
| `DELETE` | `/api/search-history` | Limpar histórico do usuário | ✅ |

### **🧪 Testes**
| Método | Endpoint | Descrição | Autenticação |
|--------|----------|-----------|--------------|
| `GET` | `/api/test/country/:country` | Testar busca por país | ❌ |

## 📊 Modelos de Dados

### **👤 User (Usuário)**
```javascript
{
  id: UUID,           // Identificador único
  name: String,       // Nome do usuário
  email: String,      // Email (único)
  password: String,   // Senha criptografada
  createdAt: Date,    // Data de criação
  updatedAt: Date     // Data de atualização
}
```

### **📚 SearchHistory (Histórico)**
```javascript
{
  id: UUID,           // Identificador único
  userId: UUID,       // ID do usuário
  city: String,       // Nome da cidade
  country: String,    // Nome do país
  temperature: Float, // Temperatura
  description: String, // Descrição do clima
  humidity: Integer,  // Umidade
  windSpeed: Float,   // Velocidade do vento
  weatherData: JSON,  // Dados completos da API
  createdAt: Date,    // Data de criação
  updatedAt: Date     // Data de atualização
}
```

## 🔧 Configuração Avançada

### **Variáveis de Ambiente**
```env
# Banco de Dados
DB_NAME=weathercontrol
DB_USER=postgres
DB_PASSWORD=senha123
DB_HOST=localhost
DB_PORT=5432
DB_DIALECT=postgres

# JWT
JWT_SECRET=meu_jwt_secret_super_seguro_aqui_123456

# OpenWeatherMap API
OPENWEATHER_API_KEY=sua_chave_da_api_openweathermap

# Servidor
PORT=5001
NODE_ENV=development
```

### **Rate Limiting**
- **Autenticação**: 5 tentativas por 15 minutos
- **Clima**: 30 requisições por minuto
- **Geocoding**: 20 requisições por minuto
- **Geral**: 100 requisições por 15 minutos

### **Cache**
- **Duração**: 10 minutos
- **Limpeza automática**: A cada 5 minutos
- **Tipos**: Dados climáticos e geocoding

## 🧪 Testes

### **Estratégia de Testes**
- **Testes unitários** para funções core
- **Testes de integração** para APIs
- **Testes de autenticação** JWT
- **Testes de validação** de dados

### **Executar Testes**
```bash
# Todos os testes
npm test

# Modo watch
npm run test:watch

# Coverage
npm run test:coverage
```

### **Cobertura de Testes**
- **Password Hashing** - bcryptjs
- **JWT Generation** - jsonwebtoken
- **Input Validation** - email e senha
- **Weather Data Processing** - estrutura de dados

## 🔒 Segurança

### **Medidas Implementadas**
- **JWT Tokens** com expiração
- **Criptografia** de senhas com bcryptjs
- **Rate Limiting** por endpoint
- **Validação** rigorosa de entrada
- **Sanitização** de dados
- **CORS** configurado
- **Headers** de segurança

### **Boas Práticas**
- **Variáveis de ambiente** para secrets
- **Validação** de dados de entrada
- **Tratamento** de erros sem vazar informações
- **Logging** de operações sensíveis
- **Timeout** em requisições externas

## 📈 Performance

### **Otimizações**
- **Cache em memória** para dados climáticos
- **Rate limiting** para prevenir abuso
- **Validação** rápida de dados
- **Queries otimizadas** no banco
- **Compressão** de respostas

### **Métricas**
- **Tempo de resposta** < 200ms (cache hit)
- **Throughput** de 100 req/min
- **Uso de memória** otimizado
- **Conexões** de banco gerenciadas

## 🐛 Tratamento de Erros

### **Tipos de Erro**
- **Erro de banco** - Conexão/query
- **Erro de API** - OpenWeatherMap/Nominatim
- **Erro de validação** - Dados inválidos
- **Erro de autenticação** - Token inválido
- **Erro de rate limit** - Muitas requisições

### **Respostas Padronizadas**
```javascript
// Sucesso
{
  "data": { ... },
  "message": "Operação realizada com sucesso"
}

// Erro
{
  "error": "Mensagem de erro",
  "code": "ERROR_CODE",
  "details": { ... }
}
```

## 📝 Logs

### **Tipos de Log**
- **Info** - Operações normais
- **Warn** - Situações de atenção
- **Error** - Erros que precisam de atenção
- **Debug** - Informações detalhadas

### **Exemplo de Log**
```
[2025-01-15 10:30:45] INFO: Usuário logado com sucesso - user@example.com
[2025-01-15 10:30:46] INFO: Cache hit para: São Paulo
[2025-01-15 10:30:47] WARN: Rate limit atingido para IP 192.168.1.1
```

## 🚀 Deploy

### **Requisitos de Produção**
- **Node.js** 18+
- **PostgreSQL** 15+
- **PM2** (recomendado)
- **Nginx** (proxy reverso)

### **Variáveis de Ambiente (Produção)**
```env
NODE_ENV=production
PORT=5001
DB_HOST=meu_host_producao
DB_PASSWORD=senha_super_segura_producao
JWT_SECRET=jwt_secret_super_seguro_producao
OPENWEATHER_API_KEY=minha_chave_producao_openweathermap
```

### **Comandos de Deploy**
```bash
# Instalar dependências
npm install --production

# Executar migrações
npm run sync-db

# Iniciar aplicação
npm start
```

## 🤝 Contribuição

### **Como Contribuir**
1. **Fork** o repositório
2. **Crie** uma branch para sua feature
3. **Implemente** suas mudanças
4. **Adicione** testes
5. **Execute** todos os testes
6. **Commit** suas mudanças
7. **Push** para a branch
8. **Abra** um Pull Request

### **Padrões de Código**
- **ESLint** configurado
- **Conventional Commits** para mensagens
- **Testes** obrigatórios para novas features
- **Documentação** atualizada

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

**Weather Control Team** - Desenvolvido para demonstrar habilidades em Node.js e desenvolvimento backend moderno.

---

<div align="center">
  <p>Node.js + Express + PostgreSQL + Sequelize</p>
  <p>Weather Control Backend - 2025</p>
</div>

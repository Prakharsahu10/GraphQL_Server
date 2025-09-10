<div align="center">

# 🚀 GraphQL Server

### A Modern, Type-Safe GraphQL API Built with Apollo Server & TypeScript

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)](https://graphql.org/)
[![Apollo Server](https://img.shields.io/badge/Apollo%20Server-311C87?style=for-the-badge&logo=apollo-graphql&logoColor=white)](https://www.apollographql.com/docs/apollo-server/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

---

_A complete GraphQL server implementation featuring user and book management with full CRUD operations, comprehensive logging, and developer-friendly tooling._

</div>

## ✨ Features

<table>
<tr>
<td>

### 🎯 **Core Features**

- 🔥 **GraphQL API** with queries & mutations
- 📚 **Type-Safe** TypeScript implementation
- 🚀 **Apollo Server** integration
- 🌐 **Express.js** web framework
- 💾 **Mock Database** with realistic data

</td>
<td>

### 🛠️ **Developer Experience**

- 🎮 **GraphQL Playground** for testing
- 📝 **Comprehensive Logging**
- 🔧 **Hot Reload** development
- 📖 **Auto-Generated Documentation**
- ✅ **Strict Type Checking**

</td>
</tr>
</table>

## 🚀 Quick Start

### Prerequisites

```bash
📋 Node.js (v14 or higher)
📦 npm or yarn package manager
```

### Installation & Setup

```bash
# 1️⃣ Install dependencies
npm install

# 2️⃣ Start development server
npm run dev

# 3️⃣ Open GraphQL Playground
open http://localhost:4000/graphql
```

<div align="center">

### 🎉 **Server Running Successfully!**

| Endpoint                  | URL                             | Description              |
| ------------------------- | ------------------------------- | ------------------------ |
| 🎮 **GraphQL Playground** | `http://localhost:4000/graphql` | Interactive API explorer |
| 🔗 **GraphQL API**        | `http://localhost:4000/graphql` | Main API endpoint        |
| 💚 **Health Check**       | `http://localhost:4000/health`  | Server status            |
| ℹ️ **Server Info**        | `http://localhost:4000/`        | API documentation        |

</div>

## 📁 Project Architecture

```
📦 GraphQL Server
├── 🏠 index.ts           # Apollo Server & Express setup
├── 📋 schema.ts          # GraphQL schema & resolvers
├── 💾 db.ts             # Mock database & data access
├── ⚙️ package.json       # Dependencies & scripts
├── 🔧 tsconfig.json      # TypeScript configuration
└── 📖 README.md          # Documentation
```

## 🎮 API Playground

### 🔍 **Queries**

<details>
<summary><strong>👥 Get All Users</strong></summary>

```graphql
query {
  users {
    id
    name
    email
    age
  }
}
```

</details>

<details>
<summary><strong>👤 Get User by ID</strong></summary>

```graphql
query {
  user(id: "1") {
    id
    name
    email
    age
  }
}
```

</details>

<details>
<summary><strong>📚 Get All Books</strong></summary>

```graphql
query {
  books {
    id
    title
    author
    publishedYear
    genre
  }
}
```

</details>

<details>
<summary><strong>📖 Get Book by ID</strong></summary>

```graphql
query {
  book(id: "1") {
    id
    title
    author
    publishedYear
    genre
  }
}
```

</details>

### ✏️ **Mutations**

<details>
<summary><strong>➕ Create New User</strong></summary>

```graphql
mutation {
  createUser(
    input: { name: "John Smith", email: "john.smith@example.com", age: 30 }
  ) {
    id
    name
    email
    age
  }
}
```

</details>

<details>
<summary><strong>📝 Create New Book</strong></summary>

```graphql
mutation {
  createBook(
    input: {
      title: "The Great Adventure"
      author: "Jane Doe"
      publishedYear: 2023
      genre: "Fiction"
    }
  ) {
    id
    title
    author
    publishedYear
    genre
  }
}
```

</details>

## � Available Scripts

| Command         | Description                               | Usage           |
| --------------- | ----------------------------------------- | --------------- |
| `npm run dev`   | 🔥 **Development** server with hot reload | `npm run dev`   |
| `npm run build` | 🏗️ **Build** TypeScript to JavaScript     | `npm run build` |
| `npm start`     | 🚀 **Production** server                  | `npm start`     |
| `npm run watch` | 👀 **Watch** mode with auto-restart       | `npm run watch` |

## 🗄️ Data Models

<table>
<tr>
<td>

### 👤 **User**

```typescript
interface User {
  id: string; // Unique identifier
  name: string; // Full name
  email: string; // Email address
  age: number; // Age in years
}
```

</td>
<td>

### 📚 **Book**

```typescript
interface Book {
  id: string; // Unique identifier
  title: string; // Book title
  author: string; // Author name
  publishedYear: number; // Publication year
  genre: string; // Book genre
}
```

</td>
</tr>
</table>

## ⚙️ Configuration

### Environment Variables

| Variable   | Default       | Description      |
| ---------- | ------------- | ---------------- |
| `PORT`     | `4000`        | Server port      |
| `NODE_ENV` | `development` | Environment mode |

### Sample `.env` file:

```bash
PORT=4000
NODE_ENV=development
```

## 🧪 Testing Your API

### 1️⃣ **Start with Hello Query**

```graphql
query {
  hello
}
```

### 2️⃣ **Explore Users**

```graphql
query {
  users {
    id
    name
  }
}
```

### 3️⃣ **Create & Query**

```graphql
mutation {
  createUser(input: { name: "Test User", email: "test@example.com", age: 25 }) {
    id
    name
  }
}
```

### 4️⃣ **Combine Operations**

```graphql
query {
  users {
    id
    name
  }
  books {
    id
    title
  }
  hello
}
```

## 🚀 Next Steps & Roadmap

<table>
<tr>
<td>

### 🏗️ **Infrastructure**

- [ ] 🗃️ Real Database (MongoDB/PostgreSQL)
- [ ] 🔐 Authentication & Authorization
- [ ] 🌐 CORS Configuration
- [ ] 🐳 Docker Containerization

</td>
<td>

### 🎯 **Features**

- [ ] ✅ Input Validation
- [ ] 🧪 Unit & Integration Tests
- [ ] 📡 Real-time Subscriptions
- [ ] 🚀 Performance Optimization

</td>
</tr>
</table>

## 🛠️ Tech Stack

<div align="center">

| Technology        | Purpose             | Version     |
| ----------------- | ------------------- | ----------- |
| **TypeScript**    | Type Safety         | `^5.0.2`    |
| **Apollo Server** | GraphQL Server      | `^3.12.0`   |
| **Express.js**    | Web Framework       | `^4.18.2`   |
| **GraphQL**       | Query Language      | `^16.6.0`   |
| **Node.js**       | Runtime Environment | `>= 14.0.0` |

</div>

## 💡 Pro Tips

> 🎮 **GraphQL Playground Tips:**
>
> - Use `Ctrl+Space` for auto-completion
> - Check the "Docs" tab for schema exploration
> - Try the "Schema" tab for visual schema representation

> 🔍 **Debugging Tips:**
>
> - Watch terminal logs for operation tracking
> - Use GraphQL variables for dynamic queries
> - Test error cases with invalid IDs

> 🚀 **Development Tips:**
>
> - Server auto-restarts on file changes
> - All operations are logged with emojis
> - Health check endpoint for monitoring

## � Support & Contributing

<div align="center">

### 🤝 **Contributing**

Contributions are welcome! Please feel free to submit a Pull Request.

### 📧 **Questions?**

Open an issue or reach out for support.

---

**⭐ Star this project if you find it helpful!**

</div>

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ using GraphQL, TypeScript & Apollo Server**

🚀 _Happy coding!_ 🚀

</div>

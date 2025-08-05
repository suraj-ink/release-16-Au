## 🚀 Viral Thread App

This is a full-stack web application built with **React** on the frontend and **Node.js + GraphQL (Apollo Server)** on the backend. The frontend uses **Apollo Client** to communicate with the GraphQL server. The project is organized using **npm workspaces**, allowing seamless development and deployment of both frontend and backend components.

The project is designed for scalability, modularity, and developer productivity. It uses GraphQL Codegen for typed queries and mutations, Redux for state management, and TypeScript across both frontend and backend.

---

## 📁 Project Structure

The project is divided into two main workspaces:

- `app/frontend`: React application with Apollo Client
- `app/server`: GraphQL server built with Node.js and TypeScript

Each workspace is independently runnable and maintainable, but they are integrated through shared tooling and scripts.

```plaintext
app/
├── frontend/
│   └── src/
│       ├── assets/                # Static files like images and fonts
│       ├── components/            # Reusable UI components
│       │   ├── auth/
│       │   ├── dashboard/
│       │   └── common/
│       ├── hooks/                 # Custom React hooks
│       ├── services/              # GraphQL queries and mutations
│       ├── states/                # Zustand or Redux
│       ├── utils/                 # Utility functions
│       ├── pages/                 # Route-level components
│       │   ├── LoginPage.tsx
│       │   ├── DashboardPage.tsx
│       ├── App.tsx                # Main app component
│       └── ApolloClient.ts        # Apollo Client setup
├── server/
│   ├── constants/                 # Shared constants and enums
│   ├── datasources/              # External API or DB connectors
│   ├── graphql/                  # Type definitions and schema fragments
│   ├── resolvers/                # Query and mutation logic
│   ├── schema/                   # Combined schema entry point
│   ├── utils/                    # Helper functions
│   └── server.ts                 # Apollo Server entry point
├── package.json                  # Root workspace config

```

---

## 🛠️ Setup Instructions

To get started, make sure you have the correct versions of Node and npm installed:

**Node.js v22** and
**npm v10**

You can verify your versions with:
**node -v &
npm -v**

Once verified, install all dependencies from the root directory using:
**npm install**

## 🚀 Running the Application

To start both the frontend and backend simultaneously, run: **npm run start**

This will launch:

The React frontend on http://localhost:5173

The GraphQL server on http://localhost:5000/graphql

You can now interact with the GraphQL API and see the frontend in action.

## 🧬 GraphQL Code Generation

To generate typed GraphQL hooks and queries for both frontend and backend, run: **npm run generate**

This command uses GraphQL Codegen to create TypeScript types and hooks based on your schema and operations. You should run this command whenever you update GraphQL schemas or queries.

## 👨‍💻 Developer Guidelines

- Keep components modular and domain-specific. Use folders like `auth`, `dashboard`, and `common` to organize UI elements.

- Use `services/` for all GraphQL operations to maintain separation of concerns between data and presentation.

- Use `hooks/` for reusable logic and stateful behavior. This improves testability and readability.

- Keep backend resolvers clean and delegate business logic to services or utility functions.

- Always run `npm run generate` after updating GraphQL schema or queries to keep types in sync.

- Use environment variables for sensitive configuration like API keys, database URLs, and secrets.

- Follow consistent naming conventions and file organization to make the codebase intuitive for all contributors.

- Use `pages/` for route-level views and `components/` for reusable UI elements.

- Keep frontend and backend decoupled but well-integrated via GraphQL.

# Project Structure
src/
├── graphql/
│   ├── schema.graphql
│   ├── resolvers.ts
│   ├── mockData.ts
│
├── lib/
│   ├── graphql-client.ts
│   └── queries/
│       ├── getPage.ts
│       ├── getMenu.ts
│       └── getNews.ts
│
├── app/
│   ├── page.tsx
│   ├── news/
│   │   └── page.tsx
│   └── [slug]/
│       └── page.tsx
│
mock-server/
└── server.ts

# 1. Install Packages
Mock Server
npm install @apollo/server graphql
npm install @graphql-tools/schema
Next.js
npm install graphql-request

# start the server:
npx tsx mock-server/server.ts

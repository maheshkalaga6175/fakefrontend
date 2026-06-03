import fs from "fs";
import path from "path";

import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { makeExecutableSchema } from "@graphql-tools/schema";

import { resolvers } from "../src/graphql/resolvers";

async function startServer() {
  const typeDefs = fs.readFileSync(
    path.join(process.cwd(), "src/graphql/schema.graphql"),
    "utf8"
  );

  const schema = makeExecutableSchema({
    typeDefs,
    resolvers
  });

  const server = new ApolloServer({
    schema
  });

  const { url } = await startStandaloneServer(server, {
    listen: {
      port: 4000
    }
  });

  console.log(`🚀 GraphQL Mock Server running at ${url}`);
}

startServer().catch((err) => {
  console.error(err);
  process.exit(1);
});
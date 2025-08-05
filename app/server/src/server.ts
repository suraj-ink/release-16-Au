import { ApolloServer, GraphQLServerContext } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import cors from "cors";
import typeDefs from "./schema";
import resolvers from "./resolvers";
import express, { Express, RequestHandler } from "express";
import bodyParser from "body-parser";
import { IRequestContext } from "./types";
import {
  depthLimitValidator,
  graphqlExtension,
  GraphQLRateLimit,
  noAliasValidation,
  queryComplexcityValidator,
} from "./graphql";
import { makeExecutableSchema } from "@graphql-tools/schema";
import http from "http";
import { log } from "./utils/logger";
import config from "./utils/config";
import { AppDataSources } from "./datasources/index";
import { graphqlUploadExpress } from "graphql-upload-minimal";
;

const app: Express = express();
const serverStart = async () => {
  const port = config.PORT || "5000";
  const graphQLUri = config.GRAPHQL_URI || "/api/v1/bff";

  const httpServer = http.createServer(app);
  //@ts-ignore
  const uploadHandler = graphqlUploadExpress({ maxFileSize: 10000000, maxFiles: 10 }) as RequestHandler;
  //graphqlUploadExpress({ maxFileSize: 10000000, maxFiles: 10, maxFieldSize: 10000000 });
  app.use(uploadHandler);


  app.use(bodyParser.json());
  const { rateLimitDirectiveTypeDefs, rateLimitTransFormer } =
    GraphQLRateLimit("rateLimit");
  let schema = makeExecutableSchema({
    typeDefs: [rateLimitDirectiveTypeDefs, typeDefs],
    resolvers,
  });
  schema = rateLimitTransFormer(schema);

  const server = new ApolloServer<IRequestContext>({
    schema,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      graphqlExtension,
      {
        async serverWillStart(requestContext: GraphQLServerContext) {
          log.info(
            `Apollo server starting with config:\n ${requestContext.apollo}`
          );
        },
      },
    ],
    formatError: (formattedError) => {
      log.error(`formttedError: ${formattedError}`);
      if (formattedError.extensions?.stacktrace) {
        delete formattedError.extensions?.stacktrace;
      }
      return formattedError;
    },
    validationRules: [
      depthLimitValidator(),
      queryComplexcityValidator(),
      noAliasValidation,
    ],
  });

  await server.start();

  app.use(
    graphQLUri,
    cors<cors.CorsRequest>(),
    express.json(),
    // @ts-ignore
    expressMiddleware(server, {
      context: async ({ req }): Promise<any> => {
        const contextValue = { headers: req.headers };
        return {
          dataSources: new AppDataSources(contextValue),
        };
      },
    })
  );

  app.get("/.well-known/apollo/server-health", (req, res) => {
    res.status(200).send("🚀 Server health is okay!!");
  });
  await new Promise<void>((resolve) =>
    httpServer.listen({ port: port }, resolve)
  );

  console.log(`🚀 Server ready at http://localhost:${port}${graphQLUri}`);
};

serverStart().then(() => {
  console.log(" I am automatic working");
});

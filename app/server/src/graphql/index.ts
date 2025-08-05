import { ApolloServerPlugin } from "@apollo/server";
import depthLimit from "graphql-depth-limit";
import { MapperKind, getDirective, mapSchema } from "@graphql-tools/utils";
import { IRequestContext } from "../types";
import qeryComplexity, { simpleEstimator } from "graphql-query-complexity";
import { createValidation } from "graphql-no-alias";
import {
  defaultFieldResolver,
  GraphQLError,
  GraphQLSchema,
  GraphQLFieldResolver,
} from "graphql";
import { getGraphQLRateLimiter } from "graphql-rate-limit";
import { log } from "../utils/logger";

const QUERY_MAX_DEPTH = 10;
const QUERY_MAX_COMPLEXITY = 1000;

const depthLimitValidator = () => depthLimit(QUERY_MAX_DEPTH);
const queryComplexcityValidator = () =>
  qeryComplexity({
    maximumComplexity: QUERY_MAX_COMPLEXITY,
    estimators: [simpleEstimator({ defaultComplexity: 1 })],
  });
const graphqlExtension: ApolloServerPlugin<IRequestContext> = {
  async requestDidStart(requestContext) {
    log.info(`Request started at " + ${new Date()}`);
    return {
      async didEncounterErrors(error) {
        log.error(`Request ended at ${new Date()}, with errors:\n ${error}`);
      },
      async willSendResponse(requestContext) {
        const { response } = requestContext;
        log.info(
          `Request ended at ${new Date()}, with success response:\n ${response.http.status}`
        );
      },
    };
  },
};

const { validation: noAliasValidation } = createValidation({
  permissions: {
    Query: { "*": 1 },
    Mutation: { "*": 1 },
  },
  errorFn: (_typeName: any, _fieldName: any, _maxAllowed: any, _node: any, _ctx: any) => {
    return new GraphQLError("Aliasing not allowed on GraphQL BFF");
  },
});

const rateLimiter = getGraphQLRateLimiter({
  identifyContext: (ctx) => ctx.authorization,
});

interface RateLimitArgs {
  max: number;
  window: string;
  message?: string;
  identityArgs?: string[];
  arrayLengthField?: string;
}

const GraphQLRateLimit = (directiveName: string) => {
  return {
    rateLimitDirectiveTypeDefs: `directive @${directiveName}(
        max: Int
        window: String
        message: String
        identityArgs: [String]
        arrayLengthField: String
      ) on FIELD_DEFINITION
    `,
    rateLimitTransFormer: (schema: GraphQLSchema) =>
      mapSchema(schema, {
        [MapperKind.OBJECT_FIELD]: (fieldConfig) => {
          const rateLimitDirective = getDirective(
            schema,
            fieldConfig,
            directiveName
          )?.[0] as RateLimitArgs;

          if (rateLimitDirective) {
            const { resolve = defaultFieldResolver } = fieldConfig;

            fieldConfig.resolve = async function (source, args, context, info) {
              const errorMessage = await rateLimiter(
                {
                  parent: source,
                  args,
                  context,
                  info,
                },
                rateLimitDirective
              );
              if (errorMessage) {
                throw new Error(
                  `Max rate limit hit on ${fieldConfig.astNode?.name.value}: ${errorMessage}`
                );
              }
              return await (
                resolve as GraphQLFieldResolver<any, any, any>
              ).call(this, source, args, context, info);
            };
            return fieldConfig;
          }
        },
      }),
  };
};

export {
  depthLimitValidator,
  queryComplexcityValidator,
  GraphQLRateLimit,
  graphqlExtension,
  noAliasValidation,
};

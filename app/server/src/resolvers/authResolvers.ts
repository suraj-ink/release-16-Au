import { ApiKey, UserSession } from "../__generated__/graphql";
import { AppDataSources } from "../datasources";

interface HelloTestArgs {
  name: string;
}

export const AuthResolver = {
  Query: {
    helloTest: (_: any, args: HelloTestArgs, dataSources: AppDataSources) => {
      const { name } = args;
      return {
        say: `Hello, world with NODMONE ${JSON.stringify(dataSources)}!`,
      };
    },
    getApiKey: async (
      _: any,
      __: any,
      { dataSources }: { dataSources: AppDataSources }
    ): Promise<ApiKey> => {
      try {
        console.log(`get ApiKey Call in resolver`);
        return dataSources.authApi.getApiKey();
      } catch (error: any) {
        console.log("error in api call----", error);
        throw new Error(error.message);
      }
    },
  },

  Mutation: {
    signIn: async (
      _: any,
      { username, password }: { username: string; password: string },
      { dataSources }: { dataSources: AppDataSources }
    ): Promise<UserSession> => {
      try {
        const userAuth = await dataSources.authApi.userSignIn(
          username,
          password
        );
        if (!userAuth) {
          throw new Error("Username or password is not correct");
        }
        return userAuth;
      } catch (error: any) {
        throw new Error(error.message);
      }
    },

    generateApiKey: async (
      _: any,
      { days }: { days: number },
      { dataSources }: { dataSources: AppDataSources }
    ): Promise<ApiKey> => {
      try {
        const apiKey = await dataSources.authApi.generateApiKey(days);
        if (apiKey) {
          return apiKey;
        } else {
          throw new Error("Something went wrong");
        }
      } catch (error: any) {
        throw new Error(error.message);
      }
    },
    revokeApiKey: async (
      _: any,
      __: any,
      { dataSources }: { dataSources: AppDataSources }
    ): Promise<String> => {
      try {
        return await dataSources.authApi.revokeApiKey();
      } catch (error: any) {
        throw new Error(error.message);
      }
    },
  },
};

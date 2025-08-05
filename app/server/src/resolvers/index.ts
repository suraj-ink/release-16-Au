import { mergeResolvers } from "@graphql-tools/merge";
import { AuthResolver } from "./authResolvers";

const resolvers = mergeResolvers([AuthResolver]);

export default resolvers;
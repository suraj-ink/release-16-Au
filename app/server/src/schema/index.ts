import { authTypeDefs } from "./ auth_schema";
import { testTypeDefs } from "./test_schema";
import { mergeTypeDefs } from "@graphql-tools/merge";

const typeDefs = mergeTypeDefs([testTypeDefs, authTypeDefs]);

export default typeDefs;
import { gql } from "graphql-tag";
export const testTypeDefs = gql`
  type Query {
    helloTest(name: String): Hsay
  }`;
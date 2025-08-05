import { gql } from "graphql-tag";
export const authTypeDefs = gql`
  type Query {
    getApiKey: ApiKey
  }

  type Mutation {
    signIn(username: String, password: String): UserSession
    signUp(userInfo: SignUpInput): Message
    generateApiKey(days: Int): ApiKey
    revokeApiKey: String
  }

  input SignUpInput {
    firstname: String
    lastname: String
    email: String
    mobile: String
    password: String
  }

  type UserSession {
    user: AuthUser!
    token: String!
  }

  type AuthUser {
    id: String!
    name: String!
    email: String!
    image: String
  }

  type Message {
    message: String
  }

  type Hsay {
    say: String
  }

  type ApiKey {
    key: String
    expiredAt: String
  }
`;

import { ApolloClient, InMemoryCache, } from "@apollo/client";
import createUploadLink from "apollo-upload-client/createUploadLink.mjs"
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";

const uploadLink = createUploadLink({
  uri: 'http://localhost:5000/api/v1/bff'
});

// const link = ApolloLink.from([uploadLink]);

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem("token");
  if (token) {
    return {
      headers: {
        ...headers,
        authorization: token,
      },
    };
  } else {
    return {
      headers: {
        ...headers,
      },
    };
  }
});

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message }) => {
      if (message.includes("401: Unauthorized")) {
        localStorage.removeItem("session");
        localStorage.removeItem("token");
        window.location.href = "/sign-in";
      }
    });
  }

  if (networkError) {
    console.log(`[Network error]: ${networkError}`);
  }
});

const client = new ApolloClient({
  link: errorLink.concat(authLink.concat(uploadLink)),
  cache: new InMemoryCache(),
});

export default client;
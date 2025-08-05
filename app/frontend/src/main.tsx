import * as React from "react";
import * as ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Router } from "./routes/Routers";
import { Provider } from "react-redux";
import store from "./store";
import { ApolloProvider } from "@apollo/client";
import client from "./utils/ ApolloClient";
import ErrorBoundary from "./utils/ErrorBoundary";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ApolloProvider client={client}>
        <ErrorBoundary>
          <RouterProvider router={Router} />
        </ErrorBoundary>
      </ApolloProvider>
    </Provider>
  </React.StrictMode>
);

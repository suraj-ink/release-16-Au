import { IncomingHttpHeaders } from "http";

export interface IRequestContext {
  headers: IncomingHttpHeaders;
}

export interface DatasourceContext {
  contextValue: IRequestContext;
}
export interface GraphQLServerContext {
  apollo: {
    request: {
      headers: IncomingHttpHeaders;
    };
  };
}
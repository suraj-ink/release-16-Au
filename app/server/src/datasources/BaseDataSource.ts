import { AugmentedRequest, RESTDataSource } from "@apollo/datasource-rest";
import { DatasourceContext, IRequestContext } from "../types";
import { log } from "../utils/logger";

export interface BaseContext {
  token: string;
  columns: string[];
  otherConfig: {
    someKey: string;
    anotherKey: number;
  };
}

export default abstract class BaseDataSource extends RESTDataSource {
  contextValue: IRequestContext;

  constructor(options: DatasourceContext) {
    super();
    this.contextValue = options.contextValue;
    log.info(
      "BaseDatasource Constructor Context value:",
      JSON.stringify(options.contextValue)
    );
  }

  override willSendRequest(_path: string, request: AugmentedRequest): void {
    try {
      log.info("Context value:", JSON.stringify(this.contextValue));
      log.info("Request headers:", JSON.stringify(request.headers));

      if (this.contextValue.headers.authorization) {
        request.headers["Authorization"] =
          `Bearer ${this.contextValue.headers.authorization}`;
      }
      request.headers["Content-Type"] = "application/json";
    } catch (error: any) {
      this.handleError(error);
    }
  }

  protected handleError(error: Error): never {
    console.error("Datasource Error:", error);
    throw new Error("Internal server error");
  }
}

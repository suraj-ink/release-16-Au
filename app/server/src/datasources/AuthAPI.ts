import { ApiKey, UserSession } from "../__generated__/graphql";
import { APIEndpoints } from "../constants/AuthAPIConstant";
import { DatasourceContext } from "../types";
import config from "../utils/config";
import { parseError } from "../utils/errorParsor";
import { log } from "../utils/logger";
import BaseDataSource from "./BaseDataSource";

class AuthAPI extends BaseDataSource {
  override baseURL = config.CLIENT_API;

  constructor(options: DatasourceContext) {
    super(options);
    this.contextValue = options.contextValue;
  }

  public async userSignIn(
    username: String,
    password: String
  ): Promise<UserSession> {
    try {
      log.info(
        `sign in user with username: ${username} and url ${this.baseURL}`
      );
      return await this.post<UserSession>(APIEndpoints.SIGNIN, {
        body: { username, password },
      });
    } catch (error) {
      log.error(parseError(`got error in signin api call: ${error}`));
      throw error;
    }
  }

  public async generateApiKey(days: number): Promise<ApiKey> {
    try {
      log.info(`generate api key call for days ${days}`);
      return await this.post<ApiKey>(APIEndpoints.GENERATE_API_KEY, {
        params: { days: days.toString() },
      });
    } catch (error) {
      log.error(parseError(`got error in generate key api call: ${error}`));
      throw error;
    }
  }

  public async revokeApiKey(): Promise<String> {
    try {
      log.info(`revoke api key call for`);
      return await this.put<String>(APIEndpoints.REVOKE_API_KEY);
    } catch (error) {
      log.error(parseError(`got error in revoke APIkey api call: ${error}`));
      throw error;
    }
  }

  public async getApiKey(): Promise<ApiKey> {
    try {
      log.info(`get api key call`);
      return await this.get<ApiKey>(APIEndpoints.GET_API_KEY);
    } catch (error) {
      log.error(parseError(`got error in get APIKey api call: ${error}`));
      throw error;
    }
  }
}

export default AuthAPI;

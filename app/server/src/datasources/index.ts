// import AdminAPI from "./AdminAPI";
import AuthAPI from "./AuthAPI";
// import UserAPI from "./UserAPI";

export class AppDataSources {
  authApi: AuthAPI;
  // adminApi: AdminAPI;
  // userApi: UserAPI;

  constructor(contextValue: any) {
    this.authApi = new AuthAPI({ contextValue });
    // this.adminApi = new AdminAPI({ contextValue });
    // this.userApi = new UserAPI({ contextValue });
  }
}
import * as dotenv from "dotenv";
import path from "path";

// Get the current file's directory
// In CommonJS, __filename and __dirname are available by default.
// If using ES modules, use import.meta.url and path.dirname.

dotenv.config({ path: path.resolve(__dirname, '../../../../.env.dev') });


const filterEnvVariables = (prefix: string) => {
  return Object.keys(process.env)
    .filter((key) => key.startsWith(prefix))
    .reduce(
      (env, key) => {
        const envValue = process.env[key] || "";
        env[key.replace(prefix + "_", "")] = envValue;
        return env;
      },
      {} as Record<string, string>
    );
};

const config = filterEnvVariables("VTA_SERVER");

export default config;

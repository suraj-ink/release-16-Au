const filterEnvVariables = (prefix: string) => {
  return Object.keys(import.meta.env)
    .filter((key) => key.startsWith(prefix))
    .reduce(
      (env, key) => {
        const envValue = import.meta.env[key] || "";
        env[key.replace(prefix + "_", "")] = envValue;
        return env;
      },
      {} as Record<string, string>
    );
};

const config = filterEnvVariables("VTA_FRONTEND");

export default config;
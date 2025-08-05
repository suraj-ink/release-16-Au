export const parseError = (error: any) => {
  return error instanceof Error ? error.message : JSON.stringify(error);
};

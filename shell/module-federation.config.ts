export const mfConfig = {
  name: "shell",
  remotes: {
    list_remote: "list_remote@http://localhost:8081/mf-manifest.json",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
};

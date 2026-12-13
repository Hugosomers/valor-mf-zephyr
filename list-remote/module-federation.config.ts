export const mfConfig = {
  name: "list_remote",
  exposes: {
    "./List": "./src/exposed/List.tsx",
  },
  shared: {
    react: { singleton: true },
    "react-dom": { singleton: true },
  },
};

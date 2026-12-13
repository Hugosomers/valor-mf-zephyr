import ReactDOM from "react-dom/client";

import "./standalone.css";

import "./index.css";

import List from "./exposed/List";

const App = () => <List />;

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);

root.render(<App />);

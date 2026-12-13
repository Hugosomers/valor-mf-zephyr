import { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

const List = lazy(() => import("list_remote/List"));

const App = () => (
  <div className="mt-10 text-3xl mx-auto max-w-6xl">
    <div>Name: shell</div>

    <Suspense fallback="Loading Button">
      <List />
    </Suspense>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);

root.render(<App />);

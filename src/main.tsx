import "primeflex/primeflex.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primeicons/primeicons.css";
import "./assets/css/styles.css";
import "./assets/css/flags.css";

import { PrimeReactProvider } from "primereact/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./helpers/queryClient";
import ReactDOM from "react-dom/client";
import reportWebVitals from "./reportWebVitals";
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";

import { routers } from "./routers";
import { stores } from "./stores";

const container = document.getElementById("root");
if (!container) throw new Error("The Portal root element is missing.");
const root = ReactDOM.createRoot(container);

root.render(
  <Provider store={stores}>
    <QueryClientProvider client={queryClient}>
      <PrimeReactProvider>
        <RouterProvider router={routers} />
      </PrimeReactProvider>
    </QueryClientProvider>
  </Provider>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

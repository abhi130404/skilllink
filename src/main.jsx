import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css"; // Tailwind CSS import
import App from "./App";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Provider } from "react-redux";
import store from "./redux/store";
// import { Provider } from "react-redux";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // <React.StrictMode>
    <Provider  store={store}>
       <GoogleOAuthProvider clientId="1234567890-abc123def456ghi789jkl012mno345pqr.apps.googleusercontent.com">
        <BrowserRouter>
          <App />
        </BrowserRouter>
        </GoogleOAuthProvider>
    </Provider>
  // </React.StrictMode>
);

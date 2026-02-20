import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";
import { Toaster } from "sonner";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      richColors
      theme="dark"
      toastOptions={{
        style: {
          background: '#1A120B',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          color: '#E0E0E0',
        },
      }}
    />
  </React.StrictMode>,
);

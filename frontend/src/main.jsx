import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import { AuthProvider } from "./context/AuthContext"  // Asegúrate que esté aquí

import "./index.css" // si tienes Tailwind u otro CSS

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
  <React.StrictMode>
    <AuthProvider>         {/* ✅ Aquí es donde se debe envolver */}
      <App />
    </AuthProvider>
  </React.StrictMode>
)

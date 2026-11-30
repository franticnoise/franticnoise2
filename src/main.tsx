import "@fontsource-variable/inter"
import "@fontsource-variable/space-grotesk"
import "./index.css"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { App } from "./app"

const root = document.getElementById("root")
if (!root) throw new Error("Missing Frantic Noise application root")

createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)

import './index.css'
import { createRoot } from "react-dom/client";
import App  from "./App.jsx";

let root = createRoot(document.querySelector('#root'))

root.render(<App />)
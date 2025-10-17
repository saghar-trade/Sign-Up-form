import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import SignUp from "./Component/SingUp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SignUp />
  </StrictMode>
);

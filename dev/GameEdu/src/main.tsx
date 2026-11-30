import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HasilJawaban from "./components/HasilJawaban";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HasilJawaban />
  </StrictMode>
);

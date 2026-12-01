import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HasilJawaban from "./components/HasilJawaban";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemen root tidak ditemukan");
}

createRoot(rootElement).render(
  <StrictMode>
    <HasilJawaban />
  </StrictMode>
);

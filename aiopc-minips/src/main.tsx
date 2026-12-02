import { createRoot } from "react-dom/client";
import MiniAppShowcase from "./app/components/MiniAppShowcase";
import "./styles/index.css";

const returnToShowcase = () => {
  window.location.assign("/");
};

createRoot(document.getElementById("root")!).render(
  <MiniAppShowcase onBackToHome={returnToShowcase} />,
);

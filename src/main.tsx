import { createRoot } from "react-dom/client";
import MobilePreviewWrapper from "./app/components/MobilePreviewWrapper";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <MobilePreviewWrapper />,
);

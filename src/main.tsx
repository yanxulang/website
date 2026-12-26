import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Layout, type Page } from "./components/Layout";
import "./styles.css";

async function boot() {
  const page = (document.body.dataset.page || "home") as Page;
  let content;
  if (page === "download") {
    const { DownloadPage } = await import("./pages/DownloadPage");
    content = <DownloadPage />;
  } else if (page === "not-found") {
    const { NotFoundPage } = await import("./pages/NotFoundPage");
    content = <NotFoundPage />;
  } else {
    const { HomePage } = await import("./pages/HomePage");
    content = <HomePage />;
  }

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <Layout page={page}>{content}</Layout>
    </StrictMode>
  );
}

void boot();

"use client";

import { createElement } from "react";
import { createRoot } from "react-dom/client";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { CatalogPageRenderer } from "@/components/catalog-pages";
import { CATALOG_PAGES } from "@/data/catalog";

const PAGE_SIZE = 720;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function waitForPaint() {
  return new Promise<void>((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

/**
 * Builds a multi-page PDF by rendering each catalog page
 * the same way the scroll view does (CatalogPageRenderer).
 */
export async function exportScrollCatalogPdf(
  onProgress?: (current: number, total: number) => void
) {
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = [
    "position:fixed",
    "left:-14000px",
    "top:0",
    `width:${PAGE_SIZE}px`,
    "pointer-events:none",
    "z-index:-1",
  ].join(";");
  document.body.appendChild(host);

  const root = createRoot(host);
  let pdf: jsPDF | null = null;

  try {
    for (let i = 0; i < CATALOG_PAGES.length; i++) {
      const pageNumber = CATALOG_PAGES[i].pageNumber;
      onProgress?.(i + 1, CATALOG_PAGES.length);

      root.render(
        createElement(
          "div",
          {
            id: "pdf-capture-frame",
            className: "overflow-hidden bg-navy-950 text-slate-100",
            style: {
              width: PAGE_SIZE,
              height: PAGE_SIZE,
            },
          },
          createElement(CatalogPageRenderer, {
            pageNumber,
            onGoToPage: () => undefined,
            onOpenInquiry: () => undefined,
          })
        )
      );

      await waitForPaint();
      await wait(150);

      const frame = host.querySelector("#pdf-capture-frame");
      if (!(frame instanceof HTMLElement)) {
        throw new Error("قاب صفحه برای خروجی PDF پیدا نشد");
      }

      const canvas = await html2canvas(frame, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#090d16",
        logging: false,
        width: PAGE_SIZE,
        height: PAGE_SIZE,
        windowWidth: PAGE_SIZE,
        windowHeight: PAGE_SIZE,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.93);
      const width = canvas.width;
      const height = canvas.height;

      if (!pdf) {
        pdf = new jsPDF({
          orientation: width >= height ? "landscape" : "portrait",
          unit: "px",
          format: [width, height],
          hotfixes: ["px_scaling"],
        });
      } else {
        pdf.addPage(
          [width, height],
          width >= height ? "landscape" : "portrait"
        );
      }

      pdf.addImage(imgData, "JPEG", 0, 0, width, height);
    }

    if (!pdf) throw new Error("PDF ساخته نشد");
    pdf.save("SarveSabz-Catalog-Scroll.pdf");
  } finally {
    root.unmount();
    host.remove();
  }
}

import { Suspense } from "react";
import { FlipbookViewer } from "@/components/flipbook-viewer";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="hero-bg flex min-h-screen items-center justify-center text-sm text-leaf">
          در حال بارگذاری کاتالوگ سرو سبز چاپگر...
        </div>
      }
    >
      <FlipbookViewer />
    </Suspense>
  );
}

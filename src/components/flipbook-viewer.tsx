"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Grid2x2,
  List,
  Maximize2,
  Minimize2,
  Phone,
  ScrollText,
  Search,
  Send,
  Share2,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { SarvLogoMark } from "@/components/brand-mark";
import { CatalogPageRenderer } from "@/components/catalog-pages";
import { CATALOG_PAGES, COMPANY_INFO } from "@/data/catalog";
import { exportScrollCatalogPdf } from "@/lib/export-catalog-pdf";
import { playPageFlipSound } from "@/lib/flip-sound";
import { cn } from "@/lib/utils";

type ViewMode = "single" | "spread" | "scroll";

function clampPage(n: number) {
  if (Number.isNaN(n) || n < 1) return 1;
  if (n > CATALOG_PAGES.length) return CATALOG_PAGES.length;
  return n;
}

export function FlipbookViewer() {
  const searchParams = useSearchParams();
  const initialPage = clampPage(Number(searchParams.get("page") || 1));

  const [page, setPage] = useState<number>(initialPage);
  const [flipDir, setFlipDir] = useState<"next" | "prev">("next");
  const [flipSeq, setFlipSeq] = useState<number>(0);
  const [viewMode, setViewMode] = useState<ViewMode>("single");
  const [zoom, setZoom] = useState<number>(1);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const [tocOpen, setTocOpen] = useState<boolean>(false);
  const [thumbsOpen, setThumbsOpen] = useState<boolean>(false);
  const [shareOpen, setShareOpen] = useState<boolean>(false);
  const [inquiryOpen, setInquiryOpen] = useState<boolean>(false);
  const [inquiryTopic, setInquiryTopic] = useState<string>(
    "قرارداد نگهداری و سرویس سالیانه"
  );
  const [inquiryForm, setInquiryForm] = useState({
    orgName: "",
    contactName: "",
    phone: "",
    notes: "",
  });
  const [inquirySent, setInquirySent] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>("");
  const [pdfExporting, setPdfExporting] = useState(false);
  const [pdfProgress, setPdfProgress] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Compute displayed pages in spread mode (RTL 2-page spreads: [1,2], [3,4], ..., [11,12])
  const visiblePages = useMemo(() => {
    if (viewMode !== "spread") return [page];
    const odd = page % 2 === 1 ? page : page - 1;
    const next = odd + 1;
    return next <= CATALOG_PAGES.length ? [odd, next] : [odd];
  }, [page, viewMode]);

  const currentMeta =
    CATALOG_PAGES.find((p) => p.pageNumber === page) || CATALOG_PAGES[0];

  const syncUrl = useCallback((targetPage: number) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(targetPage));
    window.history.replaceState({}, "", url.toString());
    setShareUrl(url.toString());
  }, []);

  useEffect(() => {
    syncUrl(page);
  }, [page, syncUrl]);

  const goToPage = useCallback(
    (target: number) => {
      const next = clampPage(target);
      if (next === page) return;
      const dir: "next" | "prev" = next > page ? "next" : "prev";
      setFlipDir(dir);
      if (viewMode !== "scroll") {
        setFlipSeq((s) => s + 1);
      }
      if (soundOn) playPageFlipSound();
      setPage(next);
    },
    [page, soundOn, viewMode, visiblePages]
  );

  const stepNext = useCallback(() => {
    if (viewMode === "spread") {
      const odd = page % 2 === 1 ? page : page - 1;
      return goToPage(Math.min(odd + 2, CATALOG_PAGES.length - 1));
    }
    goToPage(page + 1);
  }, [goToPage, page, viewMode]);

  const stepPrev = useCallback(() => {
    if (viewMode === "spread") {
      const odd = page % 2 === 1 ? page : page - 1;
      return goToPage(Math.max(odd - 2, 1));
    }
    goToPage(page - 1);
  }, [goToPage, page, viewMode]);

  // Keyboard navigation
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement ||
        document.activeElement instanceof HTMLSelectElement
      ) {
        if (e.key === "Escape") {
          setTocOpen(false);
          setThumbsOpen(false);
          setShareOpen(false);
          setInquiryOpen(false);
        }
        return;
      }
      // In RTL, ArrowLeft advances forward to next page, ArrowRight goes back
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepNext();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepPrev();
      } else if (e.key === "Escape") {
        setTocOpen(false);
        setThumbsOpen(false);
        setShareOpen(false);
        setInquiryOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepNext, stepPrev]);

  // Fullscreen sync
  useEffect(() => {
    function onFsChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  function toggleFullscreen() {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => undefined);
    } else {
      document.exitFullscreen().catch(() => undefined);
    }
  }

  function openInquiryModal(topic?: string) {
    if (topic) setInquiryTopic(topic);
    setInquirySent(false);
    setInquiryOpen(true);
  }

  async function handleCopyShare() {
    const link = shareUrl || window.location.href;
    await navigator.clipboard.writeText(link).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  async function handleNativeShare() {
    const link = shareUrl || window.location.href;
    if (navigator.share) {
      await navigator
        .share({
          title: `${COMPANY_INFO.name} — ${currentMeta.title}`,
          text: currentMeta.summary,
          url: link,
        })
        .catch(() => undefined);
    } else {
      await handleCopyShare();
    }
  }

  async function handleDownloadScrollPdf() {
    if (pdfExporting) return;
    setPdfExporting(true);
    setPdfProgress("آماده‌سازی…");
    try {
      await exportScrollCatalogPdf((current, total) => {
        setPdfProgress(
          `${current.toLocaleString("fa-IR")} / ${total.toLocaleString("fa-IR")}`
        );
      });
    } catch (err) {
      console.error(err);
      window.alert("ساخت PDF با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
    } finally {
      setPdfExporting(false);
      setPdfProgress("");
    }
  }

  function handleInquirySubmit(e: FormEvent) {
    e.preventDefault();
    setInquirySent(true);
  }

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATALOG_PAGES;
    return CATALOG_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`درخواست مشاوره از کاتالوگ آنلاین: ${inquiryTopic}`);
    const body = encodeURIComponent(
      `نام سازمان: ${inquiryForm.orgName}\nنام تماس: ${inquiryForm.contactName}\nشماره تماس: ${inquiryForm.phone}\nموضوع: ${inquiryTopic}\nتوضیحات: ${inquiryForm.notes}`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  }, [inquiryForm, inquiryTopic]);

  const isFirst = viewMode === "spread" ? visiblePages.includes(1) : page === 1;
  const isLast =
    viewMode === "spread"
      ? visiblePages.includes(CATALOG_PAGES.length)
      : page === CATALOG_PAGES.length;

  return (
    <div
      ref={containerRef}
      className="flex min-h-screen flex-col hero-bg text-slate-100"
    >
      {/* Top Toolbar (Cataloger style) */}
      <header className="sticky top-0 z-30 border-b border-white/10 glass px-3 py-2.5 backdrop-blur-md sm:px-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 p-1.5">
              <SarvLogoMark variant="white" className="h-6" />
            </div>
            <div>
              <h1 className="text-xs font-extrabold text-white sm:text-sm">
                کاتالوگ آنلاین سرو سبز چاپگر
              </h1>
              <p className="text-[10px] text-leaf/90" dir="ltr">
                ESARV.COM •{" "}
                <span dir="rtl">
                  {visiblePages.length === 2
                    ? `صفحه ${visiblePages[0].toLocaleString("fa-IR")} و ${visiblePages[1].toLocaleString("fa-IR")} از ${CATALOG_PAGES.length.toLocaleString("fa-IR")}`
                    : `صفحه ${page.toLocaleString("fa-IR")} از ${CATALOG_PAGES.length.toLocaleString("fa-IR")}`}
                </span>
              </p>
            </div>
          </div>

          {/* Center / Right Tools */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              className="glass inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-100 transition hover:border-leaf/40 hover:bg-white/15"
              title="فهرست و جستجو"
            >
              <List className="h-4 w-4 text-leaf" />
              <span className="hidden sm:inline">فهرست و جستجو</span>
            </button>

            <button
              type="button"
              onClick={() => setThumbsOpen(true)}
              className="glass inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-100 transition hover:border-leaf/40 hover:bg-white/15"
              title="نمای شبکه‌ای صفحات"
            >
              <Grid2x2 className="h-4 w-4 text-leaf" />
              <span className="hidden md:inline">همه صفحات</span>
            </button>

            {/* View mode toggle */}
            <div className="glass hidden items-center rounded-lg p-0.5 sm:flex">
              <button
                type="button"
                onClick={() => setViewMode("single")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition",
                  viewMode === "single"
                    ? "bg-leaf text-navy-950 shadow-leaf"
                    : "text-slate-300 hover:text-white"
                )}
                title="نمای تک‌صفحه"
              >
                <FileText className="h-3.5 w-3.5" />
                تک‌صفحه
              </button>
              <button
                type="button"
                onClick={() => setViewMode("spread")}
                className={cn(
                  "hidden items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition md:inline-flex",
                  viewMode === "spread"
                    ? "bg-leaf text-navy-950 shadow-leaf"
                    : "text-slate-300 hover:text-white"
                )}
                title="نمای کتابی دوصفحه‌ای"
              >
                <BookOpen className="h-3.5 w-3.5" />
                دوصفحه‌ای
              </button>
              <button
                type="button"
                onClick={() => setViewMode("scroll")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium transition",
                  viewMode === "scroll"
                    ? "bg-leaf text-navy-950 shadow-leaf"
                    : "text-slate-300 hover:text-white"
                )}
                title="نمای اسکرول عمودی"
              >
                <ScrollText className="h-3.5 w-3.5" />
                اسکرولی
              </button>
            </div>

            {/* Zoom controls */}
            {viewMode !== "scroll" && (
              <div className="glass hidden items-center gap-0.5 rounded-lg px-1 py-0.5 md:flex">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
                  className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                  title="کوچک‌نمایی"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="px-1.5 text-[11px] font-semibold text-slate-200"
                  title="بازنشانی بزرگنمایی"
                >
                  {Math.round(zoom * 100)}٪
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.1).toFixed(2)))}
                  className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                  title="بزرگ‌نمایی"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="glass rounded-lg p-1.5 text-slate-200 transition hover:border-leaf/40 hover:bg-white/15"
              title={soundOn ? "قطع صدای ورق‌زدن" : "فعال‌کردن صدای ورق‌زدن"}
            >
              {soundOn ? (
                <Volume2 className="h-4 w-4 text-leaf" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-400" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="glass hidden rounded-lg p-1.5 text-slate-200 transition hover:border-leaf/40 hover:bg-white/15 sm:inline-flex"
              title="تمام‌صفحه"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="glass rounded-lg p-1.5 text-slate-200 transition hover:border-leaf/40 hover:bg-white/15"
              title="اشتراک‌گذاری لینک این صفحه"
            >
              <Share2 className="h-4 w-4 text-leaf" />
            </button>

            <button
              type="button"
              onClick={handleDownloadScrollPdf}
              disabled={pdfExporting}
              className="glass inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-100 transition hover:border-leaf/40 hover:bg-white/15 disabled:cursor-wait disabled:opacity-60"
              title="دانلود PDF نسخه اسکرولی کاتالوگ"
            >
              <Download className="h-4 w-4 text-leaf" />
              <span className="hidden lg:inline">
                {pdfExporting ? pdfProgress || "PDF…" : "PDF"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openInquiryModal("درخواست مشاوره و استعلام قیمت")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-leaf px-3 py-1.5 text-xs font-bold text-navy-950 shadow-leaf transition hover:bg-leaf-dim"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>مشاوره</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Stage */}
      {viewMode === "scroll" ? (
        <main className="mx-auto w-full max-w-3xl flex-1 space-y-8 px-4 py-8">
          {CATALOG_PAGES.map((item) => (
            <section
              key={item.id}
              id={`page-${item.pageNumber}`}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-leaf">
                  صفحه {item.pageNumber.toLocaleString("fa-IR")} — {item.title}
                </span>
                <span>{item.category}</span>
              </div>
              <div className="min-h-[480px] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10 sm:aspect-square">
                <CatalogPageRenderer
                  pageNumber={item.pageNumber}
                  onGoToPage={(p) => {
                    setViewMode("single");
                    goToPage(p);
                  }}
                  onOpenInquiry={openInquiryModal}
                />
              </div>
            </section>
          ))}
        </main>
      ) : (
        <main
          className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-5 sm:px-14 sm:py-6"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) < 45) return;
            // Swipe right-to-left in RTL advances forward
            if (delta < 0) stepNext();
            else stepPrev();
          }}
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(166,220,118,0.18),transparent_68%)]" />

          {/* Prev button (right side in RTL) */}
          <button
            type="button"
            onClick={stepPrev}
            disabled={isFirst}
            aria-label="صفحه قبلی"
            className="glass absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white transition hover:border-leaf/50 hover:bg-leaf hover:text-navy-950 disabled:pointer-events-none disabled:opacity-25 sm:right-5 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Book Viewport */}
          <div
            className="relative z-10 flex items-center justify-center transition-transform duration-200"
            style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
          >
            <div
              key={`pages-${flipSeq}`}
              className={cn(
                "relative flex overflow-hidden rounded-2xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/15",
                visiblePages.length === 2
                  ? "w-[min(94vw,146vh,1160px)] aspect-[2/1]"
                  : "w-[94vw] h-[min(74vh,580px)] sm:h-auto sm:w-[min(86vw,70vh,580px)] sm:aspect-square",
                flipDir === "next" ? "animate-page-next" : "animate-page-prev"
              )}
            >
              {visiblePages.map((pNum, idx) => (
                <div
                  key={`${idx}-${pNum}`}
                  className={cn(
                    "relative h-full overflow-hidden",
                    visiblePages.length === 2 ? "w-1/2" : "w-full",
                    visiblePages.length === 2 &&
                      idx === 0 &&
                      "border-l border-black/15"
                  )}
                >
                  <CatalogPageRenderer
                    pageNumber={pNum}
                    onGoToPage={(target) => {
                      if (viewMode === "spread" && pNum === 1 && target === 2) {
                        stepNext();
                      } else {
                        goToPage(target);
                      }
                    }}
                    onOpenInquiry={openInquiryModal}
                  />
                  {visiblePages.length === 2 && (
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-y-0 w-8",
                        idx === 0
                          ? "left-0 bg-gradient-to-r from-black/20 to-transparent"
                          : "right-0 bg-gradient-to-l from-black/20 to-transparent"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Next button (left side in RTL) */}
          <button
            type="button"
            onClick={stepNext}
            disabled={isLast}
            aria-label="صفحه بعدی"
            className="glass absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white transition hover:border-leaf/50 hover:bg-leaf hover:text-navy-950 disabled:pointer-events-none disabled:opacity-25 sm:left-5 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        </main>
      )}

      {/* Bottom Scrubber & Page Indicator */}
      <footer className="sticky bottom-0 z-20 border-t border-white/10 glass px-4 py-2.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <span className="rounded-md bg-leaf/20 px-2 py-0.5 text-[11px] font-bold text-leaf">
              {currentMeta.category}
            </span>
            <p className="truncate text-xs font-medium text-slate-200">
              {currentMeta.title}
            </p>
          </div>

          {/* Interactive Page Dots / Progress */}
          <div className="flex items-center justify-center gap-1.5">
            {CATALOG_PAGES.map((p) => {
              const active = visiblePages.includes(p.pageNumber);
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => {
                    if (viewMode === "scroll") {
                      document
                        .getElementById(`page-${p.pageNumber}`)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                    goToPage(p.pageNumber);
                  }}
                  title={`صفحه ${p.pageNumber.toLocaleString("fa-IR")}: ${p.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    active
                      ? "w-7 bg-leaf"
                      : "w-2 bg-white/25 hover:bg-white/50"
                  )}
                />
              );
            })}
          </div>
        </div>
      </footer>

      {/* TOC + Search Drawer */}
      {tocOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col border-l border-white/10 glass-strong bg-navy-900/95 p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-base font-bold">فهرست و جستجو در کاتالوگ</h2>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative my-3">
              <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو: گارانتی، دیجی‌کالا، Cost Per Page، Sharp..."
                className="glass w-full rounded-xl py-2.5 pl-3 pr-9 text-sm text-white placeholder:text-slate-400 focus:border-leaf focus:outline-none"
              />
            </div>

            <div className="flex-1 space-y-2 overflow-y-auto pl-1">
              {filteredPages.length === 0 && (
                <p className="py-8 text-center text-sm text-slate-400">
                  موردی با این عبارت یافت نشد.
                </p>
              )}
              {filteredPages.map((item) => {
                const active = item.pageNumber === page;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      goToPage(item.pageNumber);
                      setTocOpen(false);
                      if (viewMode === "scroll") {
                        setTimeout(() => {
                          document
                            .getElementById(`page-${item.pageNumber}`)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }, 60);
                      }
                    }}
                    className={cn(
                      "w-full rounded-xl border p-3 text-right transition",
                      active
                        ? "border-leaf bg-leaf/15"
                        : "glass-soft hover:bg-white/10"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-leaf">
                        صفحه {item.pageNumber.toLocaleString("fa-IR")} •{" "}
                        {item.category}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {item.pdfPageLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-300">
                      {item.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex-1" onClick={() => setTocOpen(false)} />
        </div>
      )}

      {/* Thumbnails Grid Modal */}
      {thumbsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="flex max-h-[88vh] w-full max-w-5xl flex-col rounded-2xl border border-white/15 glass-strong bg-navy-900/95 p-5 text-white shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h2 className="text-base font-bold">نمای کلی همه صفحات کاتالوگ</h2>
                <p className="text-xs text-slate-400">
                  روی هر صفحه کلیک کنید تا مستقیماً به آن بروید
                </p>
              </div>
              <button
                type="button"
                onClick={() => setThumbsOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid flex-1 gap-3 overflow-y-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {CATALOG_PAGES.map((item) => {
                const active = visiblePages.includes(item.pageNumber);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      goToPage(item.pageNumber);
                      setThumbsOpen(false);
                      if (viewMode === "scroll") {
                        setTimeout(() => {
                          document
                            .getElementById(`page-${item.pageNumber}`)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }, 60);
                      }
                    }}
                    className={cn(
                      "flex flex-col justify-between rounded-xl border p-3.5 text-right transition",
                      active
                        ? "border-leaf bg-leaf/15"
                        : "glass-soft hover:border-leaf/50 hover:bg-white/10"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-leaf text-xs font-black text-navy-950">
                          {item.pageNumber.toLocaleString("fa-IR")}
                        </span>
                        <span className="text-[10px] text-leaf">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-300">
                        {item.summary}
                      </p>
                    </div>
                    <p className="mt-3 text-[11px] font-semibold text-[#ff934c]">
                      مشاهده صفحه ←
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Share & QR Modal */}
      {shareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/15 glass-strong bg-navy-900/95 p-5 text-white shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-base font-bold">
                اشتراک‌گذاری صفحه {page.toLocaleString("fa-IR")}
              </h2>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="rounded-2xl bg-white p-3">
                <QRCodeSVG
                  value={shareUrl || `https://${COMPANY_INFO.domain}`}
                  size={156}
                />
              </div>
              <p className="text-center text-xs text-slate-300">
                با اسکن این QR یا کپی لینک، کاربر دقیقاً به{" "}
                <strong className="text-leaf">{currentMeta.title}</strong>{" "}
                هدایت می‌شود.
              </p>

              <div className="flex w-full items-center gap-2 rounded-xl border border-white/15 bg-black/30 px-3 py-2">
                <input
                  readOnly
                  value={shareUrl}
                  dir="ltr"
                  className="w-full bg-transparent text-left text-xs text-slate-200 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-leaf px-3 py-1.5 text-xs font-bold text-navy-950 hover:bg-leaf-dim"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      کپی شد
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      کپی
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleNativeShare}
                className="w-full rounded-xl border border-white/15 bg-white/10 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                ارسال لینک (Share)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Consultation / Inquiry Modal */}
      {inquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="glass-strong w-full max-w-md rounded-2xl bg-navy-900/95 p-5 text-slate-100 shadow-glass">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h2 className="text-base font-black text-leaf">
                  درخواست مشاوره و پیش‌فاکتور
                </h2>
                <p className="text-xs text-slate-400">
                  {COMPANY_INFO.name} — پاسخ‌گویی سریع سازمانی
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {inquirySent ? (
              <div className="space-y-4 py-2 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-leaf/20 text-leaf">
                  <Check className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">
                    پیش‌نویس درخواست شما آماده شد
                  </p>
                  <p className="text-xs leading-6 text-slate-300">
                    می‌توانید همین الان از طریق ایمیل سازمانی یا تماس مستقیم با
                    واحد فروش و پشتیبانی سرو سبز چاپگر ارتباط بگیرید:
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-leaf px-4 py-2.5 text-xs font-bold text-navy-950 hover:bg-leaf-dim"
                  >
                    <Send className="h-4 w-4" />
                    ارسال ایمیل به {COMPANY_INFO.email}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl glass px-4 py-2.5 text-xs font-bold text-leaf hover:border-leaf/50"
                  >
                    <Phone className="h-4 w-4" />
                    تماس فوری: {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            ) : (
              <form className="space-y-3" onSubmit={handleInquirySubmit}>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    موضوع درخواست
                  </label>
                  <select
                    value={inquiryTopic}
                    onChange={(e) => setInquiryTopic(e.target.value)}
                    className="glass h-10 w-full rounded-lg bg-navy-950/40 px-3 text-xs text-white focus:border-leaf focus:outline-none"
                  >
                    <option value="درخواست مشاوره و استعلام قیمت">
                      درخواست مشاوره و استعلام قیمت
                    </option>
                    <option value="فروش تجهیزات و قرارداد نگهداری">
                      فروش تجهیزات و قرارداد نگهداری
                    </option>
                    <option value="قرارداد نگهداری و سرویس سالیانه">
                      قرارداد نگهداری و سرویس سالیانه
                    </option>
                    <option value="پیشنهاد قرارداد Cost Per Page">
                      پیشنهاد قرارداد Cost Per Page
                    </option>
                    <option value="تعمیر فوری چاپگر در محل">
                      تعمیر فوری چاپگر در محل
                    </option>
                    <option value="راهکارهای شبکه و چاپ مرکزی">
                      راهکارهای شبکه و چاپ مرکزی
                    </option>
                    <option value="شروع همکاری سازمانی">
                      شروع همکاری سازمانی
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    نام سازمان / شرکت
                  </label>
                  <input
                    required
                    value={inquiryForm.orgName}
                    onChange={(e) =>
                      setInquiryForm((f) => ({ ...f, orgName: e.target.value }))
                    }
                    placeholder="مثلاً گروه صنعتی ..."
                    className="glass h-10 w-full rounded-lg bg-navy-950/40 px-3 text-xs text-white placeholder:text-slate-500 focus:border-leaf focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      نام و نام خانوادگی
                    </label>
                    <input
                      required
                      value={inquiryForm.contactName}
                      onChange={(e) =>
                        setInquiryForm((f) => ({
                          ...f,
                          contactName: e.target.value,
                        }))
                      }
                      className="glass h-10 w-full rounded-lg bg-navy-950/40 px-3 text-xs text-white focus:border-leaf focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-300">
                      شماره تماس
                    </label>
                    <input
                      required
                      dir="ltr"
                      value={inquiryForm.phone}
                      onChange={(e) =>
                        setInquiryForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder="0912..."
                      className="glass h-10 w-full rounded-lg bg-navy-950/40 px-3 text-left text-xs text-white placeholder:text-slate-500 focus:border-leaf focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-300">
                    توضیحات (مدل دستگاه‌ها یا تعداد چاپ ماهانه)
                  </label>
                  <textarea
                    rows={3}
                    value={inquiryForm.notes}
                    onChange={(e) =>
                      setInquiryForm((f) => ({ ...f, notes: e.target.value }))
                    }
                    className="glass w-full rounded-lg bg-navy-950/40 p-2.5 text-xs text-white focus:border-leaf focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-leaf py-2.5 text-xs font-bold text-navy-950 shadow-leaf transition hover:bg-leaf-dim"
                >
                  آماده‌سازی و ارسال درخواست
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

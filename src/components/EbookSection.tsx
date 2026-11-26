import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  FileText,
} from 'lucide-react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist/types/src/display/api';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

type ViewMode = 'reader' | 'iframe';

export function EbookSection() {
  const { ebook } = SITE_CONFIG;
  const openExternalUrl = ebook.googleDriveViewUrl || ebook.pdfUrl;
  const iframeSrc = ebook.googleDrivePreviewUrl || `${ebook.pdfUrl}#view=FitH&toolbar=1`;

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(13);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoom, setZoom] = useState<number>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('reader');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [containerWidth, setContainerWidth] = useState<number>(520);

  const coverCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const readerCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const readerContainerRef = useRef<HTMLDivElement | null>(null);
  const readerSectionRef = useRef<HTMLDivElement | null>(null);

  // Dynamically load pdfjs-dist and the real PDF document so initial page paint stays lightweight
  useEffect(() => {
    let cancelled = false;
    let loadingTask: { destroy: () => Promise<void> } | null = null;
    setIsLoading(true);
    setLoadError(false);

    Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
    ])
      .then(([pdfjsLib, workerModule]) => {
        if (cancelled) return;
        pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;
        const task = pdfjsLib.getDocument({ url: ebook.pdfUrl });
        loadingTask = task;
        return task.promise;
      })
      .then((doc) => {
        if (cancelled || !doc) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setIsLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadError(true);
        setIsLoading(false);
      });

    return () => {
      cancelled = true;
      loadingTask?.destroy().catch(() => {});
    };
  }, [ebook.pdfUrl]);

  // Render authentic Page 1 cover onto the cover showcase canvas
  useEffect(() => {
    if (!pdfDoc || !coverCanvasRef.current) return;

    let renderTask: RenderTask | null = null;
    let cancelled = false;

    pdfDoc.getPage(1).then((page) => {
      if (cancelled || !coverCanvasRef.current) return;
      const canvas = coverCanvasRef.current;
      const context = canvas.getContext('2d');
      if (!context) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetCssWidth = 280;
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = targetCssWidth / baseViewport.width;
      const viewport = page.getViewport({ scale: scale * dpr });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      renderTask = page.render({
        canvasContext: context,
        viewport,
        canvas,
      });

      renderTask.promise.catch(() => {});
    });

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc]);

  // Measure reader width responsively so mobile and desktop both render crisp pages
  useEffect(() => {
    const el = readerContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const available = el.clientWidth - 24;
      if (available > 0) {
        setContainerWidth(Math.min(available, isFullscreen ? 760 : 560));
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isFullscreen, viewMode]);

  // Render active page inside interactive reader
  useEffect(() => {
    if (!pdfDoc || viewMode !== 'reader' || !readerCanvasRef.current) return;

    let renderTask: RenderTask | null = null;
    let cancelled = false;

    pdfDoc.getPage(currentPage).then((page) => {
      if (cancelled || !readerCanvasRef.current) return;
      const canvas = readerCanvasRef.current;
      const context = canvas.getContext('2d');
      if (!context) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const baseViewport = page.getViewport({ scale: 1 });
      const fitScale = containerWidth / baseViewport.width;
      const appliedScale = fitScale * zoom;
      const viewport = page.getViewport({ scale: appliedScale * dpr });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      renderTask = page.render({
        canvasContext: context,
        viewport,
        canvas,
      });

      renderTask.promise.catch(() => {});
    });

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, currentPage, containerWidth, zoom, viewMode, isFullscreen]);

  const goToPrev = useCallback(() => {
    setCurrentPage((p) => Math.max(1, p - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentPage((p) => Math.min(numPages, p + 1));
  }, [numPages]);

  const jumpToPage = useCallback((page: number) => {
    setViewMode('reader');
    setCurrentPage(page);
    readerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleStartReading = () => {
    setViewMode('reader');
    if (currentPage === 1) {
      setCurrentPage(2);
    }
    readerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Keyboard navigation when fullscreen modal is open
  useEffect(() => {
    if (!isFullscreen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isFullscreen, goToNext, goToPrev]);

  const readerControls = (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6DBD4] bg-[#FCF9F7] px-4 py-3 sm:px-6">
      {/* Mode switcher */}
      <div
        role="tablist"
        aria-label="Modo de visualização do e-book"
        className="inline-flex items-center rounded-lg bg-[#F1E7E1] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'reader'}
          onClick={() => setViewMode('reader')}
          className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
            viewMode === 'reader'
              ? 'bg-[#FFFFFF] text-[#3B2D26] shadow-xs'
              : 'text-[#6E594E] hover:text-[#3B2D26]'
          }`}
        >
          Leitura confortável
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'iframe'}
          onClick={() => setViewMode('iframe')}
          className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
            viewMode === 'iframe'
              ? 'bg-[#FFFFFF] text-[#3B2D26] shadow-xs'
              : 'text-[#6E594E] hover:text-[#3B2D26]'
          }`}
        >
          Visualizador PDF
        </button>
      </div>

      {/* Page & zoom controls when in interactive reader mode */}
      {viewMode === 'reader' && !loadError && (
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={goToPrev}
              disabled={currentPage <= 1}
              aria-label="Página anterior"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6DBD4] bg-[#FFFFFF] text-[#3B2D26] transition-colors hover:bg-[#F3EBE5] disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[82px] text-center text-xs font-medium text-[#5C473D] tabular-nums">
              {currentPage} / {numPages}
            </span>
            <button
              type="button"
              onClick={goToNext}
              disabled={currentPage >= numPages}
              aria-label="Próxima página"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6DBD4] bg-[#FFFFFF] text-[#3B2D26] transition-colors hover:bg-[#F3EBE5] disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="hidden sm:inline-flex items-center gap-1 border-l border-[#E6DBD4] pl-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
              disabled={zoom <= 0.8}
              aria-label="Diminuir zoom"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6DBD4] bg-[#FFFFFF] text-[#5C473D] transition-colors hover:bg-[#F3EBE5] disabled:opacity-40"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
              disabled={zoom >= 1.45}
              aria-label="Aumentar zoom"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6DBD4] bg-[#FFFFFF] text-[#5C473D] transition-colors hover:bg-[#F3EBE5] disabled:opacity-40"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            aria-label={isFullscreen ? 'Sair da tela cheia' : 'Expandir leitura'}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E6DBD4] bg-[#FFFFFF] px-3 text-xs font-medium text-[#5C473D] transition-colors hover:bg-[#F3EBE5]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Fechar</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Expandir</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );

  const readerCanvasArea = (
    <div
      ref={readerContainerRef}
      className={`relative flex flex-col items-center justify-center overflow-x-auto bg-[#EFE6DF]/70 px-3 py-6 sm:px-6 sm:py-8 ${
        isFullscreen ? 'flex-1 overflow-y-auto' : 'min-h-[480px] sm:min-h-[620px]'
      }`}
    >
      {viewMode === 'iframe' ? (
        <div className="w-full max-w-4xl">
          <iframe
            src={iframeSrc}
            title={ebook.documentTitle}
            className="h-[540px] sm:h-[680px] w-full rounded-xl border border-[#DFD2C9] bg-[#FFFFFF]"
            loading="lazy"
          />
          <p className="mt-3 text-center text-xs text-[#7A6358]">
            Se o seu navegador não exibir o documento incorporado acima, utilize o botão abaixo para abrir o arquivo diretamente.
          </p>
        </div>
      ) : loadError ? (
        <div className="max-w-md py-10 text-center">
          <FileText className="mx-auto h-10 w-10 text-[#9E7E70]" aria-hidden="true" />
          <p className="mt-4 font-editorial text-2xl text-[#3B2D26]">
            Visualização alternativa disponível
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#5C473D]">
            Seu navegador não conseguiu renderizar o PDF diretamente nesta página. Você pode abrir e ler o e-book gratuitamente em uma nova aba.
          </p>
          <a
            href={openExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#6B4F43] px-6 py-2.5 text-sm font-medium text-[#FCF9F7] transition-colors hover:bg-[#563E34]"
          >
            <span>Abrir documento em nova aba</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <>
          {isLoading && (
            <div className="py-20 text-center text-sm text-[#7A6358]">
              Carregando páginas do e-book...
            </div>
          )}
          <div className={`${isLoading ? 'hidden' : 'block'}`}>
            <canvas
              ref={readerCanvasRef}
              aria-label={`Página ${currentPage} do e-book ${ebook.documentTitle}`}
              className="mx-auto rounded-lg bg-[#FFFFFF] shadow-[0_14px_34px_-12px_rgba(59,45,38,0.22)] ring-1 ring-[#E2D6CE]"
            />
          </div>

          {/* Mobile-comfortable bottom pagination controls */}
          {!isLoading && (
            <div className="mt-6 flex w-full max-w-md items-center justify-between gap-3">
              <button
                type="button"
                onClick={goToPrev}
                disabled={currentPage <= 1}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#D8C8BE] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#3B2D26] transition-colors hover:bg-[#F6EAE7] disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                onClick={goToNext}
                disabled={currentPage >= numPages}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#6B4F43] px-4 py-2 text-sm font-medium text-[#FCF9F7] transition-colors hover:bg-[#563E34] disabled:opacity-40 disabled:pointer-events-none"
              >
                <span>Próxima</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );

  return (
    <section
      id="ebook"
      className="border-t border-[#EAE0D8] bg-[#F6EAE7]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          {/* Editorial Intro & Authentic Cover Preview */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Authentic Cover Rendered from Page 1 of the Real PDF */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-3xl bg-[#EEDAD5]/70 blur-xl"
                />
                <div className="relative overflow-hidden rounded-2xl border border-[#DFCFC6] bg-[#FFFFFF] p-3 shadow-[0_18px_40px_-16px_rgba(59,45,38,0.2)]">
                  {!loadError ? (
                    <canvas
                      ref={coverCanvasRef}
                      aria-label={`Capa original do e-book ${ebook.documentTitle}`}
                      className="block rounded-lg bg-[#FFFFFF]"
                    />
                  ) : (
                    <div className="flex h-[390px] w-[260px] flex-col items-center justify-center rounded-lg bg-[#FCF9F7] p-6 text-center">
                      <BookOpen className="h-8 w-8 text-[#8C6D5E]" />
                      <p className="mt-4 font-editorial text-2xl text-[#3B2D26]">
                        {ebook.documentTitle}
                      </p>
                      <p className="mt-2 text-xs text-[#7A6358]">
                        Psicóloga {SITE_CONFIG.name}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* E-book Details, Real Chapter List & Primary CTAs */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#8C6D5E]">
                Leitura gratuita · Material original
              </p>

              <h2 className="mt-2 font-editorial text-[clamp(2.15rem,4vw,3.25rem)] font-medium leading-tight text-[#3B2D26]">
                {ebook.sectionTitle}
              </h2>

              <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#5C473D]">
                {ebook.sectionSubtitle}
              </p>

              <p className="mt-5 font-editorial text-2xl italic text-[#6B4F43]">
                “{ebook.documentTitle}”
              </p>

              {/* Real Chapters Extracted from Page 2 of the PDF */}
              <div className="mt-6 border-t border-[#E1D3CA] pt-5">
                <p className="text-xs font-medium text-[#8A7165]">
                  Capítulos incluídos na leitura
                </p>
                <ol className="mt-3 space-y-2">
                  {ebook.chapters.map((chapter) => (
                    <li key={chapter.number}>
                      <button
                        type="button"
                        onClick={() => jumpToPage(chapter.page)}
                        className="group flex w-full items-baseline justify-between gap-4 rounded-lg py-1.5 text-left transition-colors hover:text-[#3B2D26]"
                      >
                        <span className="flex items-baseline gap-3 text-sm sm:text-[0.95rem] text-[#5C473D] group-hover:text-[#3B2D26]">
                          <span className="font-editorial text-lg font-medium text-[#8C6D5E] tabular-nums">
                            {chapter.number}.
                          </span>
                          <span>{chapter.title}</span>
                        </span>
                        <span className="text-xs text-[#8A7165] whitespace-nowrap group-hover:underline">
                          Ir para capítulo
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleStartReading}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#6B4F43] px-7 py-3 text-sm sm:text-base font-medium text-[#FCF9F7] shadow-[0_8px_22px_-8px_rgba(107,79,67,0.45)] transition-all duration-150 hover:bg-[#563E34] hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Ler e-book gratuitamente</span>
                </button>

                <a
                  href={openExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#CBB7AC] bg-[#FCF9F7] px-6 py-3 text-sm sm:text-base font-medium text-[#5C473D] transition-colors duration-150 hover:bg-[#FFFFFF] hover:text-[#3B2D26] whitespace-nowrap"
                >
                  <span>Abrir em nova aba</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Inline Reader */}
          <div
            ref={readerSectionRef}
            className="mt-14 scroll-mt-24 overflow-hidden rounded-2xl border border-[#DFCFC6] bg-[#FFFFFF] shadow-[0_12px_36px_-18px_rgba(59,45,38,0.16)]"
          >
            {readerControls}

            {/* Quick Chapter Jump Bar */}
            {viewMode === 'reader' && !loadError && (
              <div className="flex items-center gap-2 overflow-x-auto border-b border-[#EFE6E0] bg-[#FAF5F2] px-4 py-2.5 sm:px-6">
                <button
                  type="button"
                  onClick={() => setCurrentPage(1)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    currentPage <= 2
                      ? 'bg-[#EEDAD5] text-[#3B2D26]'
                      : 'text-[#6E594E] hover:bg-[#F1E7E1]'
                  }`}
                >
                  Capa e índice
                </button>
                {ebook.chapters.map((chapter, idx) => {
                  const nextStart = ebook.chapters[idx + 1]?.page ?? numPages + 1;
                  const active = currentPage >= chapter.page && currentPage < nextStart;
                  return (
                    <button
                      key={chapter.number}
                      type="button"
                      onClick={() => setCurrentPage(chapter.page)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-[#EEDAD5] text-[#3B2D26]'
                          : 'text-[#6E594E] hover:bg-[#F1E7E1]'
                      }`}
                    >
                      Cap. {chapter.number}
                    </button>
                  );
                })}
              </div>
            )}

            {!isFullscreen && readerCanvasArea}

            {/* Persistent Accessible Fallback Bar */}
            <div className="flex flex-col items-start justify-between gap-3 border-t border-[#E6DBD4] bg-[#FCF9F7] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <p className="text-xs sm:text-sm text-[#6E594E]">
                Leitura direta no site, sem necessidade de download. Caso prefira ou seu navegador não exiba o PDF, abra o documento externamente.
              </p>
              <a
                href={openExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs sm:text-sm font-medium text-[#6B4F43] underline underline-offset-4 whitespace-nowrap transition-colors hover:text-[#3B2D26]"
              >
                <span>Abrir PDF em nova aba</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Comfortable Fullscreen Reader Modal */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Leitura de ${ebook.documentTitle}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#FCF9F7]"
        >
          {readerControls}
          {readerCanvasArea}
        </div>
      )}
    </section>
  );
}

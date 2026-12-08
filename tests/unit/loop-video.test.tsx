import { act, fireEvent, render, screen } from "@testing-library/react";
import { LoopVideo } from "@/components/ui/LoopVideo";
import { Hero } from "@/components/home/Hero";
import type { LoopVideo as LoopVideoAsset } from "@/types/content";

/**
 * Vídeo decorativo do hero. Os arquivos abaixo são só nomes de teste: o jsdom não baixa nem
 * reproduz vídeo, e nenhum vídeo de teste é publicado no site.
 */
const asset: LoopVideoAsset = {
  poster: { src: "/videos/hero-poster.jpg", width: 1600, height: 1200, alt: "Quadro do vídeo" },
  sources: [
    { src: "/videos/hero-960.webm", type: "video/webm", media: "(max-width: 1023px)" },
    { src: "/videos/hero-1600.mp4", type: "video/mp4" },
  ],
};

let reducedMotion = false;
let wide = true;
let saveData = false;
const play = vi.fn(() => Promise.resolve());
const pause = vi.fn();

beforeEach(() => {
  reducedMotion = false;
  wide = true;
  saveData = false;
  play.mockClear();
  pause.mockClear();
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: query.includes("reduce")
        ? reducedMotion
        : query.includes("min-width")
          ? wide
          : false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  Object.defineProperty(navigator, "connection", {
    configurable: true,
    get: () => ({ saveData, effectiveType: "4g" }),
  });
  Object.defineProperty(HTMLMediaElement.prototype, "play", { configurable: true, value: play });
  Object.defineProperty(HTMLMediaElement.prototype, "pause", { configurable: true, value: pause });
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function renderVideo() {
  const utils = render(
    <LoopVideo sources={asset.sources}>
      <img src={asset.poster.src} alt={asset.poster.alt} />
    </LoopVideo>,
  );
  act(() => {
    vi.runAllTimers();
  });
  return utils;
}

describe("LoopVideo – vídeo decorativo do hero", () => {
  it("sem movimento reduzido: vídeo mudo, em loop, inline, oculto da tecnologia assistiva", () => {
    renderVideo();
    const video = screen.getByTestId("loop-video") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video).toHaveAttribute("loop");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("aria-hidden", "true");
    expect([...video.querySelectorAll("source")].map((s) => s.getAttribute("src"))).toEqual([
      "/videos/hero-960.webm",
      "/videos/hero-1600.mp4",
    ]);
    // O pôster continua no DOM (é o LCP e a alternativa textual).
    expect(screen.getByAltText("Quadro do vídeo")).toBeInTheDocument();
  });

  it("movimento reduzido: só o pôster, sem vídeo nem botão", () => {
    reducedMotion = true;
    renderVideo();
    expect(screen.queryByTestId("loop-video")).toBeNull();
    expect(screen.queryByTestId("loop-video-toggle")).toBeNull();
    expect(screen.getByAltText("Quadro do vídeo")).toBeInTheDocument();
  });

  it("abaixo de 768 px: só o pôster, sem baixar vídeo", () => {
    wide = false;
    renderVideo();
    expect(screen.queryByTestId("loop-video")).toBeNull();
    expect(screen.getByAltText("Quadro do vídeo")).toBeInTheDocument();
  });

  it("economia de dados: só o pôster", () => {
    saveData = true;
    renderVideo();
    expect(screen.queryByTestId("loop-video")).toBeNull();
  });

  it("botão pausa e retoma, com nome acessível coerente", () => {
    renderVideo();
    const video = screen.getByTestId("loop-video") as HTMLVideoElement;
    fireEvent(video, new Event("playing"));
    const button = screen.getByTestId("loop-video-toggle");
    expect(button).toHaveAccessibleName("Pausar vídeo");
    Object.defineProperty(video, "paused", { configurable: true, value: false });
    fireEvent.click(button);
    expect(pause).toHaveBeenCalled();
    fireEvent(video, new Event("pause"));
    expect(button).toHaveAccessibleName("Reproduzir vídeo");
    Object.defineProperty(video, "paused", { configurable: true, value: true });
    fireEvent.click(button);
    expect(play).toHaveBeenCalled();
  });

  it("falha das fontes: o vídeo sai e o pôster permanece", () => {
    renderVideo();
    const video = screen.getByTestId("loop-video") as HTMLVideoElement;
    Object.defineProperty(video, "networkState", { configurable: true, value: 3 });
    act(() => {
      video.querySelector("source")!.dispatchEvent(new Event("error"));
    });
    expect(screen.queryByTestId("loop-video")).toBeNull();
    expect(screen.getByAltText("Quadro do vídeo")).toBeInTheDocument();
  });
});

describe("Hero com vídeo", () => {
  it("público: vídeo configurado ativa as duas colunas com o pôster no lugar da foto", () => {
    render(<Hero mode="public" image={null} video={asset} />);
    expect(document.querySelector("[data-hero-layout]")).toHaveAttribute(
      "data-hero-layout",
      "two-columns",
    );
    expect(screen.getByAltText("Quadro do vídeo")).toBeInTheDocument();
  });

  it("sem vídeo e sem foto no público: nada muda (coluna única, sem <video>)", () => {
    const { container } = render(<Hero mode="public" image={null} video={null} />);
    expect(container.querySelector("[data-hero-layout]")).toHaveAttribute(
      "data-hero-layout",
      "text-only",
    );
    expect(container.querySelector("video")).toBeNull();
  });
});

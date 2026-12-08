"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoSource } from "@/types/content";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/**
 * Deve tocar vídeo? Não abaixo de 768 px (no celular o vídeo decorativo gastaria dados móveis e
 * concorreria com a página; fica o pôster), nem com movimento reduzido, economia de dados ou rede 2G.
 */
export const VIDEO_MIN_WIDTH_QUERY = "(min-width: 48rem)";
export function canPlayDecorativeVideo(): boolean {
  if (!window.matchMedia(VIDEO_MIN_WIDTH_QUERY).matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (connection?.saveData) return false;
  if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) return false;
  return true;
}

/**
 * Vídeo decorativo, sem som e em loop, sobre um pôster já renderizado no servidor (`children`).
 *
 * - O HTML do servidor não tem `<video>`: nenhum byte de vídeo antes do evento `load`, e o
 *   pôster continua sendo o LCP. Caixa com proporção reservada: sem CLS.
 * - Não toca abaixo de 768 px, com `prefers-reduced-motion`, economia de dados ou rede 2G: fica só
 *   o pôster. O vídeo começa depois do `load` e de um intervalo ocioso, sem disputar a rede com a página.
 * - Pausa fora da tela e retoma ao voltar (salvo se a pessoa pausou).
 * - Botão "Pausar vídeo"/"Reproduzir vídeo" (WCAG 2.2.2), 44 × 44 px.
 * - Falha ao carregar: o vídeo é removido e o pôster permanece.
 */
export function LoopVideo({
  sources,
  className,
  children,
}: {
  sources: VideoSource[];
  className?: string;
  children: React.ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Liga o vídeo somente depois da página carregada e se as preferências permitirem.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => setEnabled(canPlayDecorativeVideo()), 1000);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    const onMotionChange = () => {
      if (motion.matches) setEnabled(false);
    };
    motion.addEventListener("change", onMotionChange);
    return () => {
      window.removeEventListener("load", start);
      motion.removeEventListener("change", onMotionChange);
      window.clearTimeout(timer);
    };
  }, []);

  // Pausa fora da tela; retoma ao voltar, salvo pausa manual.
  useEffect(() => {
    const video = videoRef.current;
    const box = containerRef.current;
    if (!enabled || !video || !box) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (!entry.isIntersecting) video.pause();
      else if (!userPaused) void video.play().catch(() => undefined);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, [enabled, userPaused]);

  // Falha de fonte: o evento "error" das <source> não borbulha, então é ouvido na captura.
  // Sem nenhuma fonte utilizável, o vídeo sai e o pôster permanece.
  useEffect(() => {
    const video = videoRef.current;
    if (!enabled || !video) return;
    const onError = () => {
      if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        setEnabled(false);
      }
    };
    video.addEventListener("error", onError, true);
    return () => video.removeEventListener("error", onError, true);
  }, [enabled]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      void video.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      {children}
      {enabled ? (
        <>
          <video
            ref={videoRef}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
              playing ? "opacity-100" : "opacity-0",
            )}
            aria-hidden="true"
            tabIndex={-1}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            data-testid="loop-video"
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            {sources.map((s) => (
              <source key={s.src} src={s.src} type={s.type} media={s.media} />
            ))}
          </video>
          <button
            type="button"
            onClick={toggle}
            className="bg-bg/90 text-ink border-line absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-full border shadow-[var(--shadow-header)]"
            aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
            data-testid="loop-video-toggle"
          >
            <Icon name={playing ? "pause" : "play"} size={20} />
          </button>
        </>
      ) : null}
    </div>
  );
}

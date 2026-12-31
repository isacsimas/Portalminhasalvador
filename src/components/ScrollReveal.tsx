import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { ArrowUp } from 'lucide-react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale' | 'fade' | 'mask';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
}

const INITIAL_TRANSFORM: Record<RevealDirection, string> = {
  up: 'translate3d(0, 28px, 0)',
  left: 'translate3d(-30px, 0, 0)',
  right: 'translate3d(30px, 0, 0)',
  scale: 'scale3d(0.94, 0.94, 1)',
  fade: 'translate3d(0, 0, 0)',
  mask: 'translate3d(0, 34px, 0)',
};

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 520,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const revealIfNear = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.25 && rect.bottom > -200) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfNear()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0, rootMargin: '240px 0px 240px 0px' }
    );

    observer.observe(node);

    const onScroll = () => {
      if (revealIfNear()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const safetyTimer = window.setTimeout(() => {
      setVisible(true);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    }, 650);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  const isMask = direction === 'mask';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0.01,
        clipPath: isMask
          ? visible
            ? 'inset(0% 0% 0% 0%)'
            : 'inset(0% 0% 18% 0%)'
          : undefined,
        transform: visible
          ? 'translate3d(0, 0, 0) scale3d(1, 1, 1)'
          : INITIAL_TRANSFORM[direction],
        transitionProperty: isMask
          ? 'opacity, transform, clip-path'
          : 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}

export function AnimatedLine({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-[1.5px] w-full origin-left bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/50 to-white/10 ${className}`}
      style={{
        transform: visible ? 'scaleX(1)' : 'scaleX(0)',
        transition: 'transform 0.95s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    />
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.16)',
  tilt = true,
}: SpotlightCardProps) {
  const [state, setState] = useState({
    x: 0,
    y: 0,
    rx: 0,
    ry: 0,
    active: false,
  });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;

    setState({
      x,
      y,
      rx: tilt ? py * -5 : 0,
      ry: tilt ? px * 5 : 0,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() =>
        setState((prev) => ({ ...prev, rx: 0, ry: 0, active: false }))
      }
      className={`relative overflow-hidden ${className}`}
      style={{
        transform:
          tilt && state.active
            ? `perspective(900px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) translateY(-4px)`
            : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: state.active
          ? 'transform 0.16s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: state.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${state.x}px ${state.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setProgress(
        maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0
      );
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[70] pointer-events-none"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#0036AB] via-[#FFFFFF] to-[#FFFFFF]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
      className={`fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#011B5C]/95 hover:bg-[#0036AB] border border-[#FFFFFF]/60 text-[#FFFFFF] shadow-xl shadow-black/40 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF] ${
        show
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

export function useParallax(speed = 0.16) {
  const [offset, setOffset] = useState(0);
  const [ratio, setRatio] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const el = ref.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const shifted = rect.top * -speed;
        setOffset(Math.max(-72, Math.min(72, shifted)));
        const r = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
        setRatio(r);
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return { ref, offset, ratio };
}

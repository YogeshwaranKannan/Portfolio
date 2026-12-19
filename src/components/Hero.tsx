import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { profile } from "../data/content";
import { useEnv } from "../hooks/useEnv";
import Magnetic from "./Magnetic";
import { scrollToHash } from "./SmoothScroll";

const HeroScene = lazy(() => import("./HeroScene"));
const lines = ["Yogesh"];

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const { fancy, reduced } = useEnv();
  const [role, setRole] = useState(0);
  const [visible, setVisible] = useState(true);

  // Hide the text lines before the preloader lifts, so the reveal plays on the real page.
  useLayoutEffect(() => {
    if (reduced) return;
    gsap.set(".hero-line > span", { yPercent: 110 });
    gsap.set(".hero-fade", { opacity: 0, y: 20 });
  }, [reduced]);

  useEffect(() => {
    if (!ready || reduced) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero-line > span", {
        yPercent: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.12,
      });
      gsap.to(".hero-fade", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        delay: 0.5,
      });
      gsap.fromTo(
        ".scroll-hint-bar",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          duration: 1.2,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 0.3,
        },
      );
    }, root);
    return () => ctx.revert();
  }, [ready, reduced]);

  useEffect(() => {
    const t = setInterval(
      () => setRole((r) => (r + 1) % profile.roles.length),
      2400,
    );
    return () => clearInterval(t);
  }, []);

  // Pause the 3D render loop once the hero is off-screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden px-5 pb-14 pt-28 md:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
      >
        {fancy ? (
          <Suspense fallback={null}>
            <HeroScene active={visible} />
          </Suspense>
        ) : (
          // Lightweight fallback for touch, low-power and reduced-motion
          <div
            className="absolute right-[-15%] top-[12%] h-[70vw] max-h-[520px] w-[70vw] max-w-[520px] rounded-full border border-accent/40"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, var(--violet), transparent 65%)",
              opacity: 0.6,
            }}
          />
        )}
      </div>

      <p className="hero-fade relative font-mono text-sm text-muted">
        {profile.location}
      </p>
      <h1 className="relative mt-2 text-[clamp(3rem,13.5vw,14rem)] font-bold leading-[0.88] tracking-tighter">
        <span className="sr-only">{profile.name}</span>
        {lines.map((l) => (
          <span
            key={l}
            aria-hidden
            className="hero-line block overflow-hidden pb-[0.08em]"
          >
            <span className="block">{l}</span>
          </span>
        ))}
      </h1>

      <div className="hero-fade relative mt-6 flex items-center gap-3 text-xl md:text-3xl">
        <span className="text-muted">Building with</span>
        <span
          className="relative inline-block h-[1.3em] min-w-[9ch] overflow-hidden font-medium text-accent"
          aria-live="off"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={role}
              className="block"
              initial={reduced ? { opacity: 0 } : { y: "100%" }}
              animate={reduced ? { opacity: 1 } : { y: 0 }}
              exit={reduced ? { opacity: 0 } : { y: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {profile.roles[role]}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>

      <div className="hero-fade relative mt-10 flex flex-wrap items-center gap-4">
        <Magnetic>
          <a
            href="#projects"
            onClick={go("#projects")}
            data-cursor="Go"
            className="inline-flex h-14 items-center rounded-full bg-accent px-8 font-medium text-[color:var(--on-accent)]"
          >
            View Work
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href="#contact"
            onClick={go("#contact")}
            data-cursor="Go"
            className="inline-flex h-14 items-center rounded-full border border-fg/30 px-8 font-medium hover:border-accent"
          >
            Hire Me
          </a>
        </Magnetic>
      </div>

      <div
        aria-hidden
        className="hero-fade absolute bottom-14 right-5 hidden flex-col items-center gap-3 md:right-10 md:flex"
      >
        <span className="font-mono text-xs text-muted [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="h-16 w-px bg-fg/15">
          <span className="scroll-hint-bar block h-full w-px bg-accent" />
        </span>
      </div>
    </section>
  );
}

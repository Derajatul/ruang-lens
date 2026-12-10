'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { boot, cleanup, enter, leave, onPage, type PageFn } from './index';

export function Engine({ setup }: { setup?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const mode = useRef<'idle' | 'push' | 'pop'>('idle');
  const first = useRef(true);
  const currentPath = useRef(pathname);
  currentPath.current = pathname;

  // Wait for page content hydration before GSAP mutates [data-split] / [data-reveal]
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    let done = false;
    const start = () => {
      if (done) return;
      done = true;
      boot(setup);
    };
    if (document.documentElement.dataset.pageHydrated === '1') {
      requestAnimationFrame(start);
      return;
    }
    const onHydrated = () => requestAnimationFrame(start);
    window.addEventListener('engine:hydrated', onHydrated, { once: true });
    const fallback = window.setTimeout(start, 600);
    return () => {
      done = true;
      window.removeEventListener('engine:hydrated', onHydrated);
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      if (mode.current !== 'idle') return;
      mode.current = 'push';
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      await leave();
      cleanup();
      router.push(href, { scroll: false });
    };
    const onPop = () => {
      if (location.pathname === currentPath.current) return; // hash-only navigation (#konsultasi, etc.)
      mode.current = 'pop';
      cleanup();
    };
    document.addEventListener('click', onClick, true);
    addEventListener('popstate', onPop);
    return () => {
      document.removeEventListener('click', onClick, true);
      removeEventListener('popstate', onPop);
    };
  }, [router]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const pop = mode.current === 'pop';
    mode.current = 'idle';
    enter({ transition: !pop, scrollTop: !pop });
  }, [pathname]);

  return null;
}

export function usePage(fn: PageFn) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => onPage(fn), []);
}

export function HydrationGate() {
  useEffect(() => {
    document.documentElement.dataset.pageHydrated = '1';
    window.dispatchEvent(new Event('engine:hydrated'));
  }, []);
  return null;
}

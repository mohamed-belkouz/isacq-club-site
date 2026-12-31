'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Fx() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll reveal
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.05, rootMargin: '0px 0px -5% 0px' }
    );
    document.querySelectorAll('main section, main .card').forEach((el) => {
      el.classList.add('reveal');
      io.observe(el);
    });

    // Animated counters.
    // The server-rendered HTML already contains the FINAL value
    // (2023, 5, 7, 3, 35 + PFE, 900+), so no-JS / slow-JS / failed
    // animation can never leave a "0" on screen. JS only replays the
    // count-up once the stat scrolls into view, then guarantees the
    // final value again.
    const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));
    const finish = (el: HTMLElement) => {
      el.textContent = (el.dataset.count || '0') + (el.dataset.suffix || '');
      el.dataset.counted = '1';
    };
    const animate = (el: HTMLElement) => {
      if (el.dataset.counted) return;
      const end = parseFloat(el.dataset.count || '0');
      const suffix = el.dataset.suffix || '';
      if (reduced || !Number.isFinite(end)) { finish(el); return; }
      el.dataset.counted = '1';
      const duration = 1400;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else finish(el);
      };
      requestAnimationFrame(tick);
      // Safety net: whatever happens, land on the final value.
      window.setTimeout(() => finish(el), duration + 400);
    };

    let cio: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      cio = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) { cio?.unobserve(e.target); animate(e.target as HTMLElement); }
        }),
        { threshold: 0, rootMargin: '0px 0px 10% 0px' }
      );
      counters.forEach((el) => cio?.observe(el));
    } else {
      counters.forEach(animate);
    }
    // Absolute fallback: if an observer never fires (hidden tab,
    // odd browser), show final values after 2.5s instead of animating.
    const fallback = window.setTimeout(() => {
      counters.forEach((el) => { if (!el.dataset.counted) finish(el); });
    }, 2500);

    // 3D tilt + glow tracking on cards
    const move = (e: MouseEvent) => {
      const c = (e.target as HTMLElement).closest('.card') as HTMLElement | null;
      if (!c) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%');
      c.style.setProperty('--my', y * 100 + '%');
      c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
    };
    const out = (e: MouseEvent) => {
      const c = (e.target as HTMLElement).closest('.card') as HTMLElement | null;
      if (c) c.style.transform = '';
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseout', out);

    return () => {
      io.disconnect();
      cio?.disconnect();
      window.clearTimeout(fallback);
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseout', out);
    };
  }, [pathname]);

  return null;
}

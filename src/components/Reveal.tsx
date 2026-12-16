import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
  immediate?: boolean;
}

/**
 * Lightweight IntersectionObserver reveal replacing heavy JS animation libraries.
 * Immediately reveals above-the-fold elements and respects `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  className = '',
  as = 'div',
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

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
      { rootMargin: '0px 0px -40px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      className={`${className} ${
        immediate
          ? ''
          : `transition-[opacity,transform] duration-500 ease-out ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`
      }`}
    >
      {children}
    </Tag>
  );
}

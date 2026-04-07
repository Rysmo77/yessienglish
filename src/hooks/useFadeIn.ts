import { useEffect, useRef, useCallback } from 'react';

export function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const observe = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = el.querySelectorAll('.fade-in');
    elements.forEach((element) => observerRef.current!.observe(element));
  }, []);

  useEffect(() => {
    observe();

    // Use MutationObserver to detect when new .fade-in elements are added
    const el = ref.current;
    if (!el) return;

    const mutationObserver = new MutationObserver(() => {
      observe();
    });

    mutationObserver.observe(el, { childList: true, subtree: true });

    return () => {
      observerRef.current?.disconnect();
      mutationObserver.disconnect();
    };
  }, [observe]);

  return ref;
}

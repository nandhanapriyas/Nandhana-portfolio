import { useEffect, useRef, useState } from 'react';

/** Fades its children in the first time they scroll into view. */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!('IntersectionObserver' in window) || el.getBoundingClientRect().top < window.innerHeight) return;
    setWaiting(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setWaiting(false);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-waiting={waiting} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

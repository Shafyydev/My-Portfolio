import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Lightbox.css';

function Lightbox({ src, webpSrc, alt, onClose }) {
  const closeRef = useRef(null);
  const triggerRef = useRef(typeof document !== 'undefined' ? document.activeElement : null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const timer = setTimeout(() => closeRef.current?.focus(), 0);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      trigger?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="lb-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        className="lb-close"
        aria-label="Close image preview"
        onClick={onClose}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <div className="lb-content" onClick={(e) => e.stopPropagation()}>
        <picture>
          {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
          <img src={src} alt={alt} className="lb-img" />
        </picture>
      </div>
    </div>,
    document.body
  );
}

export default Lightbox;

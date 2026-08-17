import { useEffect, useRef } from 'react';

export function ShelvedNotice({ onAccept }: { onAccept: () => void }) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.focus();
  }, []);

  return (
    <div
      className="notice-root"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="notice-heading"
      aria-describedby="notice-body"
    >
      <div className="notice-stripes" aria-hidden="true" />
      <div className="notice-beacon notice-beacon--amber" aria-hidden="true" />
      <div className="notice-beacon notice-beacon--red" aria-hidden="true" />
      <div className="notice-grain" aria-hidden="true" />

      <div className="notice-panel">
        <div className="notice-tape notice-tape--top" aria-hidden="true" />

        <div className="notice-rivet notice-rivet--tl" aria-hidden="true" />
        <div className="notice-rivet notice-rivet--tr" aria-hidden="true" />
        <div className="notice-rivet notice-rivet--bl" aria-hidden="true" />
        <div className="notice-rivet notice-rivet--br" aria-hidden="true" />

        <div className="notice-glass">
          <div className="notice-sheen" aria-hidden="true" />

          <svg
            className="notice-icon"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="triFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fff4cf" />
                <stop offset="45%" stopColor="#ffcc33" />
                <stop offset="100%" stopColor="#e08a00" />
              </linearGradient>
            </defs>
            <polygon
              points="50,6 96,90 4,90"
              fill="#3a2400"
              transform="translate(0,3)"
              opacity="0.35"
            />
            <polygon
              points="50,6 96,90 4,90"
              fill="url(#triFill)"
              stroke="#5c3a00"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <rect x="45.5" y="34" width="9" height="30" rx="4" fill="#3a2400" />
            <circle cx="50" cy="74" r="5.2" fill="#3a2400" />
          </svg>

          <p className="notice-eyebrow">Site Notice — Read Before Entering</p>
          <h1 id="notice-heading" className="notice-heading">
            Under&nbsp;Renovation
          </h1>

          <p id="notice-body" className="notice-body">
            A new <span className="notice-brand">Goomba Escape</span> is coming out, and this
            site will soon be shelved from updates, so play the new version when it's out!
          </p>

          <button
            ref={buttonRef}
            type="button"
            onClick={onAccept}
            className="notice-button"
          >
            <span className="notice-button-shine" aria-hidden="true" />
            I Understand
          </button>

          <p className="notice-footer">Goomba Escape &middot; Acknowledgment Required</p>
        </div>

        <div className="notice-tape notice-tape--bottom" aria-hidden="true" />
      </div>

      <style>{`
        .notice-root {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(ellipse at 50% 30%, #2a2110 0%, #17130c 55%, #0e0b07 100%);
          font-family: 'JetBrains Mono', monospace;
          overflow: hidden;
          padding: clamp(1rem, 5vw, 2.5rem);
        }

        .notice-stripes {
          position: absolute;
          inset: -10%;
          background: repeating-linear-gradient(
            135deg,
            rgba(255, 191, 0, 0.06) 0px,
            rgba(255, 191, 0, 0.06) 26px,
            transparent 26px,
            transparent 52px
          );
          pointer-events: none;
        }

        .notice-beacon {
          position: absolute;
          width: min(70vw, 640px);
          height: min(70vw, 640px);
          border-radius: 9999px;
          filter: blur(60px);
          pointer-events: none;
          mix-blend-mode: screen;
        }
        .notice-beacon--amber {
          top: -10%;
          left: -12%;
          background: radial-gradient(circle, rgba(255, 183, 0, 0.35) 0%, rgba(255, 183, 0, 0) 70%);
          animation: driftAmber 9s ease-in-out infinite;
        }
        .notice-beacon--red {
          bottom: -14%;
          right: -12%;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.32) 0%, rgba(220, 38, 38, 0) 70%);
          animation: driftRed 9s ease-in-out infinite 1.4s;
        }

        @keyframes driftAmber {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.55; }
          50% { transform: translate(4%, 3%) scale(1.12); opacity: 0.95; }
        }
        @keyframes driftRed {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
          50% { transform: translate(-3%, -4%) scale(1.15); opacity: 0.85; }
        }

        .notice-grain {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.05;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .notice-panel {
          position: relative;
          width: min(94vw, 560px);
          border-radius: clamp(18px, 3vw, 26px);
          padding: clamp(6px, 1.4vw, 10px);
          background: linear-gradient(155deg, #d8d2c4 0%, #8f887a 45%, #55503f 100%);
          box-shadow:
            0 25px 60px -15px rgba(0, 0, 0, 0.75),
            0 2px 0 rgba(255, 255, 255, 0.25) inset,
            0 -6px 12px rgba(0, 0, 0, 0.35) inset;
        }

        .notice-rivet {
          position: absolute;
          width: clamp(10px, 1.8vw, 14px);
          height: clamp(10px, 1.8vw, 14px);
          border-radius: 9999px;
          background: radial-gradient(circle at 35% 30%, #fff8e0 0%, #c9a227 35%, #6b4d0a 100%);
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(0, 0, 0, 0.4);
          z-index: 5;
        }
        .notice-rivet--tl { top: clamp(10px, 2vw, 16px); left: clamp(10px, 2vw, 16px); }
        .notice-rivet--tr { top: clamp(10px, 2vw, 16px); right: clamp(10px, 2vw, 16px); }
        .notice-rivet--bl { bottom: clamp(10px, 2vw, 16px); left: clamp(10px, 2vw, 16px); }
        .notice-rivet--br { bottom: clamp(10px, 2vw, 16px); right: clamp(10px, 2vw, 16px); }

        .notice-tape {
          height: clamp(10px, 1.8vw, 14px);
          border-radius: 999px;
          margin: 0 clamp(2px, 1vw, 6px) 6px;
          background: repeating-linear-gradient(
            -45deg,
            #ffbf00 0px,
            #ffbf00 14px,
            #1a1610 14px,
            #1a1610 28px
          );
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.3) inset, 0 -1px 2px rgba(0, 0, 0, 0.5) inset;
        }
        .notice-tape--bottom { margin: 6px clamp(2px, 1vw, 6px) 0; }

        .notice-glass {
          position: relative;
          overflow: hidden;
          border-radius: clamp(12px, 2.2vw, 18px);
          padding: clamp(1.75rem, 5vw, 3rem) clamp(1.25rem, 5vw, 2.5rem) clamp(1.5rem, 4vw, 2.25rem);
          text-align: center;
          background: linear-gradient(180deg, #fff3d2 0%, #ffdd7a 22%, #f5b942 55%, #d98c1a 100%);
          border: 1px solid rgba(255, 255, 255, 0.5);
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) inset, 0 10px 30px rgba(0, 0, 0, 0.35) inset;
        }

        .notice-sheen {
          position: absolute;
          top: -30%;
          left: -10%;
          width: 120%;
          height: 65%;
          background: radial-gradient(ellipse at 50% 0%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 70%);
          pointer-events: none;
        }

        .notice-icon {
          position: relative;
          width: clamp(52px, 12vw, 72px);
          height: clamp(52px, 12vw, 72px);
          margin: 0 auto clamp(0.75rem, 2vw, 1.25rem);
          display: block;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3));
        }

        .notice-eyebrow {
          position: relative;
          margin: 0 0 0.5rem;
          font-size: clamp(0.6rem, 1.6vw, 0.72rem);
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #5c3a00;
          opacity: 0.85;
        }

        .notice-heading {
          position: relative;
          margin: 0 0 clamp(0.75rem, 2.5vw, 1.1rem);
          font-family: 'Oswald', sans-serif;
          font-weight: 700;
          font-size: clamp(1.9rem, 7vw, 3rem);
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #2a1a00;
          text-shadow: 0 1px 0 rgba(255, 255, 255, 0.4);
          line-height: 1.05;
        }

        .notice-body {
          position: relative;
          margin: 0 auto clamp(1.5rem, 4vw, 2.25rem);
          max-width: 42ch;
          font-size: clamp(0.95rem, 2.6vw, 1.08rem);
          line-height: 1.6;
          color: #3a2400;
        }

        .notice-brand {
          font-weight: 700;
          color: #7a1010;
        }

        .notice-button {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 52px;
          width: 100%;
          max-width: 320px;
          padding: 0.9rem 2rem;
          font-family: 'Oswald', sans-serif;
          font-weight: 600;
          font-size: clamp(0.95rem, 2.8vw, 1.1rem);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #fff6e2;
          background: linear-gradient(180deg, #e0453a 0%, #b0261e 55%, #7a1410 100%);
          border: 1px solid rgba(0, 0, 0, 0.35);
          border-radius: 9999px;
          cursor: pointer;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.35) inset,
            0 10px 20px -6px rgba(122, 20, 16, 0.7),
            0 0 0 4px rgba(122, 20, 16, 0.12);
          transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;
        }
        .notice-button:hover {
          filter: brightness(1.08);
          transform: translateY(-2px);
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.4) inset,
            0 14px 24px -6px rgba(122, 20, 16, 0.8),
            0 0 0 4px rgba(122, 20, 16, 0.18);
        }
        .notice-button:active {
          transform: translateY(1px) scale(0.98);
          filter: brightness(0.96);
        }
        .notice-button:focus-visible {
          outline: none;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.35) inset,
            0 10px 20px -6px rgba(122, 20, 16, 0.7),
            0 0 0 4px rgba(255, 221, 122, 0.85);
        }

        .notice-button-shine {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 55%;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 100%);
          pointer-events: none;
        }

        .notice-footer {
          position: relative;
          margin: clamp(1rem, 3vw, 1.4rem) 0 0;
          font-size: clamp(0.6rem, 1.8vw, 0.68rem);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #5c3a00;
          opacity: 0.7;
        }

        @media (prefers-reduced-motion: reduce) {
          .notice-beacon { animation: none; }
        }
      `}</style>
    </div>
  );
}

import React from 'react'

const MarqueeBar = () => {
  return (
    <div className="w-full bg-red-600 py-4 overflow-hidden">
      {/* Row 1 - Left to Right (Mobile: Single row) */}
      <div className="marquee-container">
        <div className="marquee-content">
          <span className="marquee-item">ELITE TRAINING</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">PROVEN RESULTS</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">PREMIUM EQUIPMENT</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">WORLD-CLASS COACHES</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">TRANSFORM YOUR LIFE</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">JOIN KURNOOL'S BEST</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">ELITE TRAINING</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">PROVEN RESULTS</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">PREMIUM EQUIPMENT</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">WORLD-CLASS COACHES</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">TRANSFORM YOUR LIFE</span>
          <span className="marquee-separator">◆</span>
          <span className="marquee-item">JOIN KURNOOL'S BEST</span>
          <span className="marquee-separator">◆</span>
        </div>
      </div>

      <style jsx>{`
        .marquee-container {
          overflow: hidden;
          position: relative;
          height: 24px;
          margin: 8px 0;
        }

        .marquee-container.reverse {
          direction: rtl;
        }

        .marquee-content {
          display: flex;
          animation: marquee 22s linear infinite;
          white-space: nowrap;
        }

        .marquee-container.reverse .marquee-content {
          animation: marquee-reverse 18s linear infinite;
        }

        .marquee-content:hover {
          animation-play-state: paused;
        }

        .marquee-item {
          font-family: 'font-display', sans-serif;
          font-size: 12px;
          letter-spacing: 3px;
          color: rgba(255, 255, 255, 0.9);
          padding: 0 12px;
          display: inline-block;
        }

        .marquee-separator {
          font-family: 'font-display', sans-serif;
          font-size: 12px;
          letter-spacing: 3px;
          color: rgba(255, 255, 255, 0.4);
          padding: 0 8px;
          display: inline-block;
        }

        @media (min-width: 768px) {
          .marquee-item {
            font-size: 14px;
          }
          .marquee-separator {
            font-size: 14px;
          }
        }

        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  )
}

export { MarqueeBar }
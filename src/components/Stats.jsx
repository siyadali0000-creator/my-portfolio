import React, { useState, useEffect, useRef } from 'react';
import { statsData } from '../data/portfolioData';
import RedStar from './RedStar';

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 1500;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="section" style={{ padding: '4rem 0', backgroundColor: '#FFFFFF' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {statsData.map((item, idx) => (
            <div
              key={idx}
              className="border-card"
              style={{
                padding: '2.5rem 2rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: idx === 1 ? 'var(--text-primary)' : 'var(--bg-primary)',
                color: idx === 1 ? '#FFFFFF' : 'var(--text-primary)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                }}
              >
                <RedStar size={18} />
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: idx === 1 ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)',
                  }}
                >
                  METRIC 0{idx + 1}
                </span>
              </div>

              <div
                style={{
                  fontSize: 'clamp(2.8rem, 4vw, 3.6rem)',
                  fontWeight: '900',
                  letterSpacing: '-0.04em',
                  lineHeight: '1',
                  marginBottom: '0.5rem',
                  color: idx === 1 ? '#FFFFFF' : 'var(--text-primary)',
                }}
              >
                <Counter target={item.value} suffix={item.suffix} />
              </div>

              <h3
                style={{
                  fontSize: '1.1rem',
                  fontWeight: '800',
                  marginBottom: '0.3rem',
                  color: idx === 1 ? '#FFFFFF' : 'var(--text-primary)',
                }}
              >
                {item.label}
              </h3>

              <p
                style={{
                  fontSize: '0.85rem',
                  color: idx === 1 ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)',
                  lineHeight: '1.5',
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

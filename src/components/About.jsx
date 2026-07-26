import React from 'react';
import RedStar from './RedStar';

export default function About() {
  const pillars = [
    "AI Content Creation",
    "AI Video Creation",
    "AI Image Generation",
    "AI Web Development",
    "AI Automation"
  ];

  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Heading & Tag */}
          <div>
            <div className="section-tag">
              <RedStar size={16} />
              <span>SIYAD ALI K • ABOUT ME</span>
            </div>
            <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)' }}>
              Combining AI Creativity & Web Technology.
            </h2>
          </div>

          {/* Right Column: Short Bio & Focus Areas */}
          <div>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '1.5rem', fontWeight: '600', lineHeight: '1.6' }}>
              I am an AI Content Creator and AI Web Developer focused on creating modern, high-quality digital experiences using cutting-edge artificial intelligence toolchains.
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.7' }}>
              By merging generative AI models with clean web development practices, I deliver creative visual content and fast web applications that stand out.
            </p>

            {/* Focus Pillars */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.75rem 1.1rem',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.88rem',
                    fontWeight: '700',
                    color: 'var(--text-primary)',
                  }}
                >
                  <RedStar size={14} />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

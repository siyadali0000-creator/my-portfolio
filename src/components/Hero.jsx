import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import RedStar from './RedStar';

export default function Hero({ scrollToSection }) {
  return (
    <section
      id="home"
      style={{
        paddingTop: '9rem',
        paddingBottom: '4rem',
        minHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        backgroundColor: '#FFFFFF',
      }}
    >
      <div className="container" style={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {/* Left Column: Headline & CTAs */}
          <div>
            {/* Small Label */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontSize: '0.82rem',
                fontWeight: '800',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
                marginBottom: '1.25rem',
              }}
            >
              <RedStar size={16} />
              <span>AI CONTENT CREATOR</span>
            </div>

            {/* Main Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5.5vw, 4.8rem)',
                fontWeight: '900',
                lineHeight: '1.05',
                letterSpacing: '-0.04em',
                marginBottom: '1.5rem',
                color: 'var(--text-primary)',
              }}
            >
              AI Content Creator & <br />
              <span style={{ position: 'relative', display: 'inline-block' }}>
                AI Web Developer
                <span
                  style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: 'rgba(229, 57, 53, 0.2)',
                  }}
                />
              </span>
            </h1>

            {/* Subtags */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                marginBottom: '1.75rem',
              }}
            >
              {['AI CONTENT', 'AI VIDEO', 'AI IMAGE', 'AI WEB DEV'].map((tag, idx) => (
                <span key={idx} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>

            {/* Short Description */}
            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
                color: 'var(--text-secondary)',
                lineHeight: '1.6',
                marginBottom: '2.5rem',
                maxWidth: '560px',
              }}
            >
              "I create high-quality AI-generated content, modern websites, and digital experiences that combine creativity with technology."
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <button onClick={() => scrollToSection('portfolio')} className="btn-primary">
                <span>VIEW PORTFOLIO</span>
                <ArrowDown size={16} />
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                <span>CONTACT ME</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Column: Premium Portrait Placeholder with Geometric Red Stars */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            {/* Background Red Geometric Star Motifs */}
            <div
              style={{
                position: 'absolute',
                top: '-25px',
                right: '5%',
                zIndex: 1,
                opacity: 0.85,
              }}
            >
              <RedStar size={72} />
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '5%',
                zIndex: 1,
                opacity: 0.6,
              }}
            >
              <RedStar size={48} />
            </div>

            {/* Portrait Placeholder Card */}
            <div
              className="border-card"
              style={{
                width: '100%',
                maxWidth: '420px',
                aspectRatio: '4 / 5',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 2,
                backgroundColor: 'var(--bg-secondary)',
                padding: '2.5rem',
                textAlign: 'center',
                boxShadow: '0 20px 40px rgba(0,0,0,0.04)',
                border: '1px solid var(--border-color)',
              }}
            >
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: '2px dashed var(--accent-red)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  backgroundColor: 'rgba(229,57,53,0.04)',
                }}
              >
                <RedStar size={36} />
              </div>

              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: '800',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                  marginBottom: '0.5rem',
                }}
              >
                PHOTO COMING SOON
              </div>

              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: '240px' }}>
                Siyad Ali K • AI Content Creator & AI Web Developer
              </p>

              {/* Red Accent Decorative Bar */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  backgroundColor: 'var(--accent-red)',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Running Marquee Ticker Bar matching reference image */}
      <div className="ticker-wrap" style={{ marginTop: '4rem' }}>
        <div className="ticker">
          <div className="ticker-item">
            <span>AI CONTENT CREATION</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>AI VIDEO CREATION</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>AI IMAGE GENERATION</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>AI WEB DEVELOPMENT</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>CREATIVE AI SOLUTIONS</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
          </div>
          <div className="ticker-item">
            <span>AI CONTENT CREATION</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>AI VIDEO CREATION</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>AI IMAGE GENERATION</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>AI WEB DEVELOPMENT</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
            <span>CREATIVE AI SOLUTIONS</span> <RedStar size={14} style={{ color: 'var(--accent-red)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}

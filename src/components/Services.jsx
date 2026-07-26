import React from 'react';
import { servicesData } from '../data/portfolioData';
import { Sparkles, Video, Image, Code, ArrowUpRight } from 'lucide-react';
import RedStar from './RedStar';

const iconMap = {
  Sparkles: Sparkles,
  Video: Video,
  Image: Image,
  Code: Code,
};

export default function Services({ scrollToSection }) {
  return (
    <section id="services" className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            <RedStar size={16} />
            <span>WHAT I DO</span>
          </div>
          <h2 className="section-title">Core Services</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            High-quality AI visual content, video production, image generation, and modern web development.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {servicesData.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Sparkles;
            return (
              <div
                key={service.id}
                className="border-card"
                style={{
                  padding: '2.5rem 2rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '2rem',
                  position: 'relative',
                }}
              >
                <div>
                  {/* Top Bar inside card */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--accent-red)',
                      }}
                    >
                      <IconComponent size={24} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-muted)' }}>
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '0.85rem' }}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {service.description}
                  </p>
                </div>

                {/* Bottom Tags & Link */}
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                    {service.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: '700',
                          color: 'var(--text-secondary)',
                          backgroundColor: 'var(--bg-secondary)',
                          padding: '0.25rem 0.6rem',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => scrollToSection('contact')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.82rem',
                      fontWeight: '800',
                      color: 'var(--text-primary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    <span>Request Service</span>
                    <ArrowUpRight size={14} color="var(--accent-red)" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

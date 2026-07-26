import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import RedStar from './RedStar';

export default function Navbar({ activeSection, scrollToSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Process', id: 'process' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255, 255, 255, 0.95)' : '#FFFFFF',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid #FFFFFF',
        padding: scrolled ? '1rem 0' : '1.5rem 0',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo with Red Star */}
        <button
          onClick={() => handleNavClick('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: '900',
            fontSize: '1.25rem',
            letterSpacing: '-0.03em',
            color: 'var(--text-primary)',
          }}
          aria-label="Siyad Portfolio Home"
        >
          <RedStar size={22} />
          <span>SIYAD.</span>
        </button>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="desktop-nav">
          <ul style={{ display: 'flex', alignItems: 'center', gap: '2rem', listStyle: 'none' }}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    style={{
                      fontSize: '0.85rem',
                      fontWeight: isActive ? '800' : '600',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      position: 'relative',
                      padding: '0.25rem 0',
                      transition: 'color 0.2s ease',
                    }}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        style={{
                          position: 'absolute',
                          bottom: '-4px',
                          left: '0',
                          right: '0',
                          height: '2px',
                          backgroundColor: 'var(--accent-red)',
                          borderRadius: '2px',
                        }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Let's Talk Button */}
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary"
            style={{ padding: '0.65rem 1.4rem', fontSize: '0.8rem' }}
          >
            <span>LET'S TALK</span>
            <ArrowUpRight size={16} />
          </button>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="mobile-toggle"
          style={{
            display: 'none',
            padding: '0.5rem',
            color: 'var(--text-primary)',
          }}
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#FFFFFF',
            borderBottom: '1px solid var(--border-color)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                textAlign: 'left',
                padding: '0.75rem 0',
                fontSize: '1rem',
                fontWeight: activeSection === item.id ? '800' : '600',
                color: activeSection === item.id ? 'var(--accent-red)' : 'var(--text-primary)',
                borderBottom: '1px solid #F5F5F5',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('contact')}
            className="btn-primary"
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            <span>LET'S TALK</span>
            <ArrowUpRight size={18} />
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}

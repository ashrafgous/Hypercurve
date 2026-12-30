"use client";

import React, { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { bookingUrl, navLinks } from './config';

export default function Navigation() {
  const [isOpen, setOpen] = useState(false);
  const panelId = useId();
  const bar = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setOpen(false);
    function handleKey(event) {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    }
    function checkOutside(event) {
      if (!bar.current?.contains(event.target)) close();
    }
    const wide = window.matchMedia('(min-width: 56rem)');
    wide.addEventListener('change', close);
    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', checkOutside);
    document.addEventListener('focusin', checkOutside);
    return () => {
      wide.removeEventListener('change', close);
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', checkOutside);
      document.removeEventListener('focusin', checkOutside);
    };
  }, [isOpen]);


  return (
    <header className="hc-header" data-open={isOpen} ref={bar}>
      <a className="hc-skip" href="#hc-main">Skip to main content</a>
      <nav className="hc-container hc-nav" aria-label="Main">
        <a className="hc-brand" href="#top" onClick={() => setOpen(false)} aria-label="Hypercurve home">
          <img src="/identity/wordmark.svg" alt="Hypercurve" width="475" height="78" />
        </a>
        <div className="hc-nav-actions">
          <a className="hc-button hc-black" href={bookingUrl} onClick={() => setOpen(false)}>Book a call</a>
          <button
            type="button"
            ref={toggle}
            onClick={() => setOpen(!isOpen)}
            className="hc-toggle"
            aria-controls={panelId}
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <div className="hc-links" id={panelId} data-open={isOpen}>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

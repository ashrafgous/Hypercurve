"use client";

import { useEffect } from 'react';

// A progressive enhancement. The server markup is always visible, even without JS.
export default function Motion() {
  useEffect(() => {
    const root = document.getElementById('top');
    if (!root || !window.IntersectionObserver || !Element.prototype.animate) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const running = new Set();
    let observer;
    function reset() {
      observer?.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    }
    function setup() {
      reset();
      if (preference.matches) return;
      observer = new IntersectionObserver(entries => {
        let sequence = 0;
        for (const {isIntersecting, target, boundingClientRect} of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          if (boundingClientRect.top < 0 || target.contains(document.activeElement)) continue;
          const animation = target.animate(
            [{opacity: 0, transform: 'translateY(16px)'}, {opacity: 1, transform: 'translateY(0)'}],
            {duration: 490, delay: Math.min(sequence++ * 55, 165), easing: 'cubic-bezier(.21,.72,.23,1)', fill: 'backwards'}
          );
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        }
      }, {rootMargin: '0px 0px -18px 0px'});
      root.querySelectorAll([
        '.hc-stack .hc-container', '.hc-services-head', '.hc-showcase',
        '.hc-title-line', '.hc-timeline li', '.hc-why-title', '.hc-reasons li',
        '.hc-center-title', '.hc-plan', '.hc-faq-grid > div', '.hc-closing .hc-container',
      ].join(',')).forEach(element => {
        if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
      });
    }
    setup();
    preference.addEventListener('change', setup);
    return () => {
      reset();
      preference.removeEventListener('change', setup);
    };
  }, []);

  return null;
}

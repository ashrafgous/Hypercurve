"use client";

import React, { useEffect, useRef, useState } from 'react';
import { siNextdotjs, siReact, siNodedotjs, siPostgresql, siMongodb, siVercel } from 'simple-icons';

const tools = [
  [siNextdotjs, 'Next.js', 'Renders pages before they reach the browser so visitors and search engines can read them right away.'],
  [siReact, 'React', 'Keeps screens interactive, from a signup form to a dashboard that updates as you filter it.'],
  [siNodedotjs, 'Node.js', 'Runs the logic behind your app, such as checking a payment or sending a confirmation email.'],
  [siPostgresql, 'PostgreSQL', 'Keeps related records in sync, such as customers, orders and payments.'],
  [siMongodb, 'MongoDB', 'Stores data that can vary from item to item, such as product listings with different specifications.'],
  [siVercel, 'Vercel', 'Gives you a preview link to test each change before it goes live.'],
];

export default function Stack() {
  const [active, setActive] = useState(null);
  const trigger = useRef(null);
  const pinned = useRef(null);
  const close = () => { pinned.current = null; setActive(null); };

  function show(button, slug) {
    if (trigger.current !== button) pinned.current = null;
    trigger.current = button;
    setActive(slug);
  }

  useEffect(() => {
    if (!active) return;
    const button = trigger.current;
    const description = button.nextElementSibling;
    function place() {
      const box = button.getBoundingClientRect();
      const center = box.left + box.width / 2;
      const bound = description.offsetWidth / 2 + 12;
      const offset = Math.max(bound, Math.min(document.documentElement.clientWidth - bound, center)) - center;
      description.style.setProperty('--shift', offset + 'px');
      description.dataset.below = String(box.top < description.offsetHeight + 18);
    }
    function outside(event) {
      if (!button.parentElement.contains(event.target)) close();
    }
    function escape(event) { if (event.key === 'Escape') close(); }
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, { passive: true });
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [active]);

  return (
    <div className="hc-stack">
      <div className="hc-container">
        <p id="hc-stack-label">Our tech stack</p>
        <ul aria-labelledby="hc-stack-label">
          {tools.map(([icon, label, description]) => {
            const id = 'hc-tip-' + icon.slug;
            const open = active === icon.slug;
            return (
              <li key={icon.slug} className={'hc-tech-' + icon.slug}
                onPointerEnter={e => {
                  if (e.pointerType === 'mouse' && !pinned.current) show(e.currentTarget.firstElementChild, icon.slug);
                }}
                onPointerLeave={e => {
                  if (e.pointerType === 'mouse' && open && !pinned.current && !e.currentTarget.firstElementChild.matches(':focus-visible')) close();
                }}>
                <button type="button" aria-describedby={id} className="hc-tool" data-visible={open}
                  onFocus={e => { if (e.target.matches(':focus-visible')) show(e.currentTarget, icon.slug); }}
                  onBlur={() => { if (open) close(); }}
                  onClick={e => {
                    if (open && (pinned.current === icon.slug || e.detail === 0)) close();
                    else {
                      show(e.currentTarget, icon.slug);
                      pinned.current = icon.slug;
                    }
                  }}>
                  <svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
                  <span>{label}</span>
                </button>
                <span className="hc-tip" role="tooltip" id={id} hidden={!open}>{description}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

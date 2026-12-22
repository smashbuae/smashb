import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Prevent synchronous ResizeObserver feedback loops (including from third-party embeds like Elfsight)
// by coalescing each observer's notifications into the next animation frame.
if (typeof window !== 'undefined' && typeof window.ResizeObserver === 'function') {
  const NativeResizeObserver = window.ResizeObserver;
  const rafIds = new WeakMap<ResizeObserver, number>();
  const pendingEntries = new WeakMap<ResizeObserver, Map<Element, ResizeObserverEntry>>();

  class SafeResizeObserver extends NativeResizeObserver {
    constructor(callback: ResizeObserverCallback) {
      super((entries, observer) => {
        let entryMap = pendingEntries.get(observer);
        if (!entryMap) {
          entryMap = new Map<Element, ResizeObserverEntry>();
          pendingEntries.set(observer, entryMap);
        }
        for (const entry of entries) {
          entryMap.set(entry.target, entry);
        }
        if (rafIds.has(observer)) return;
        const id = window.requestAnimationFrame(() => {
          rafIds.delete(observer);
          const batch = pendingEntries.get(observer);
          if (!batch || batch.size === 0) return;
          const list = Array.from(batch.values());
          batch.clear();
          callback(list, observer);
        });
        rafIds.set(observer, id);
      });
    }

    override unobserve(target: Element): void {
      pendingEntries.get(this)?.delete(target);
      super.unobserve(target);
    }

    override disconnect(): void {
      const id = rafIds.get(this);
      if (id !== undefined) {
        window.cancelAnimationFrame(id);
        rafIds.delete(this);
      }
      pendingEntries.get(this)?.clear();
      super.disconnect();
    }
  }

  window.ResizeObserver = SafeResizeObserver;
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const hasPrerenderedContent =
  rootElement.hasChildNodes() &&
  rootElement.innerHTML.trim() !== '<!--APP_HTML-->';

if (hasPrerenderedContent) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}

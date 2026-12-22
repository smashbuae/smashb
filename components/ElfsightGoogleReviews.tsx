import React, { useEffect, useRef, useState } from 'react';
import { loadElfsightScript } from '../utils/elfsight';

const ELFSIGHT_WIDGET_ID = '03fe9bea-2a6d-4a0d-8554-cd42d951f223';
const THEME_STYLE_ID = 'smashb-elfsight-reviews-theme';

const SMASHB_SHADOW_THEME_CSS = `
  :host {
    font-family: "Clash Display", "Cairo", sans-serif !important;
    color: #432724 !important;
  }

  * {
    scrollbar-width: none !important;
    -ms-overflow-style: none !important;
  }

  *::-webkit-scrollbar {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
  }

  /* Transparent widget backdrop so it sits cleanly on the section */
  .es-widget-background-container,
  .es-main-content,
  [class*="WidgetBackground__Container"],
  [class*="Main__Container"],
  [class*="Layout__Container"] {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
    border: none !important;
    color: #432724 !important;
    font-family: "Clash Display", "Cairo", sans-serif !important;
  }

  /* Keep the outer review card wrapper transparent & borderless (no double boxes) */
  .es-review-container,
  [class*="ReviewCard__Container"],
  [class*="Review__Container"] {
    background: transparent !important;
    background-color: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: #432724 !important;
  }

  /* Style ONLY the single inner review speech-bubble / card */
  .es-review-background-container,
  [class*="ReviewBackground__Container"] {
    background: #F8F4E8 !important;
    background-color: #F8F4E8 !important;
    border: 2px solid #432724 !important;
    border-radius: 20px !important;
    box-shadow: none !important;
    color: #432724 !important;
  }

  /* Header / badge container if enabled */
  .es-header-container,
  .es-badge-container,
  [class*="Header__Container"],
  [class*="HeaderComponent__Container"],
  [class*="BadgeContainer__Container"] {
    background: #F8F4E8 !important;
    background-color: #F8F4E8 !important;
    border: 2px solid #432724 !important;
    border-radius: 20px !important;
    box-shadow: none !important;
    color: #432724 !important;
  }

  /* Force dark espresso readable color on widget title & headings */
  .es-widget-title,
  .es-widget-title *,
  .es-header-title,
  .es-header-title *,
  [class*="WidgetTitle"],
  [class*="WidgetTitle"] *,
  [class*="RatingValue"],
  [class*="RatingValue"] *,
  h1, h2, h3, h4 {
    font-family: "Gimbot", "Omnes Arabic", sans-serif !important;
    color: #432724 !important;
  }

  /* Force dark espresso readable color on ALL review body text */
  .es-review-background-container p,
  .es-review-background-container span,
  .es-review-background-container div,
  .es-review-content-text,
  .es-review-content-text *,
  .es-review-content-title,
  .es-review-content-title *,
  [class*="ReviewBackground__Container"] p,
  [class*="ReviewBackground__Container"] span,
  [class*="ReviewBackground__Container"] div,
  [class*="ReviewText"],
  [class*="ReviewText"] *,
  [class*="ReviewContent"],
  [class*="ReviewContent"] * {
    font-family: "Clash Display", "Cairo", sans-serif !important;
    color: #432724 !important;
  }

  /* Reviewer name */
  .es-review-author-name,
  .es-review-author-name *,
  [class*="ReviewAuthor__Name"],
  [class*="ReviewAuthor__Name"] *,
  [class*="ReviewAuthor__Container"] a {
    font-family: "Clash Display", "Cairo", sans-serif !important;
    color: #432724 !important;
    font-weight: 700 !important;
  }

  /* Keep avatar initial letters white inside dark circles */
  .es-review-author-avatar *,
  [class*="Avatar"] *,
  [class*="Userpic"] * {
    color: #FFFFFF !important;
  }

  /* Muted espresso for dates & metadata */
  .es-review-info-date,
  .es-review-info-date *,
  [class*="ReviewInfo__Date"],
  [class*="ReviewInfo__Date"] *,
  [class*="RatingTotal"],
  [class*="Header__ReviewsCount"],
  [class*="Source__Caption"] {
    color: rgba(67, 39, 36, 0.72) !important;
  }

  /* Read more links & primary CTA buttons */
  .es-review-content-control,
  .es-review-content-control *,
  [class*="ReviewText__ReadMore"],
  [class*="ReadMore"] {
    color: #FF1C00 !important;
    font-weight: 700 !important;
  }

  .es-header-write-review-button,
  [class*="WriteReviewButton"],
  .es-load-more-button,
  [class*="LoadMoreButton"] {
    background: #FF1C00 !important;
    background-color: #FF1C00 !important;
    color: #EBE5D0 !important;
    border: none !important;
    border-radius: 12px !important;
    font-family: "Clash Display", "Cairo", sans-serif !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    box-shadow: none !important;
  }

  .es-header-write-review-button:hover,
  [class*="WriteReviewButton"]:hover,
  .es-load-more-button:hover,
  [class*="LoadMoreButton"]:hover {
    background: #C81600 !important;
    background-color: #C81600 !important;
  }

  /* Carousel arrows */
  .es-carousel-arrow-button,
  [class*="ArrowControl__ArrowControlContainer"] {
    background: #EBE5D0 !important;
    background-color: #EBE5D0 !important;
    border: 2px solid #432724 !important;
    color: #432724 !important;
    box-shadow: none !important;
  }

  .es-carousel-arrow-button svg path,
  [class*="ArrowControl__ArrowControlContainer"] svg path {
    fill: #432724 !important;
  }

  .es-carousel-arrow-button:hover,
  [class*="ArrowControl__ArrowControlContainer"]:hover {
    background: #FF1C00 !important;
    background-color: #FF1C00 !important;
    border-color: #FF1C00 !important;
    color: #EBE5D0 !important;
  }

  .es-carousel-arrow-button:hover svg path,
  [class*="ArrowControl__ArrowControlContainer"]:hover svg path {
    fill: #EBE5D0 !important;
  }

  /* Pagination dots — clearly visible on light background */
  .es-carousel-pagination-bullet,
  [class*="Pagination__Dot"],
  [class*="Pagination"] button,
  [class*="CarouselPagination"] > * {
    background-color: rgba(67, 39, 36, 0.28) !important;
  }

  .es-carousel-pagination-bullet-active,
  [class*="Pagination__Dot"][class*="active"],
  [class*="Pagination__ActiveDot"],
  [class*="Pagination"] button[aria-current="true"] {
    background-color: #FF1C00 !important;
  }
`;

function injectIntoOpenShadowRoots(root: HTMLElement): boolean {
  let injected = false;
  const candidates: Element[] = [root, ...Array.from(root.querySelectorAll('*'))];

  for (const el of candidates) {
    const shadow = (el as HTMLElement).shadowRoot;
    if (!shadow) continue;
    if (shadow.getElementById(THEME_STYLE_ID)) {
      injected = true;
      continue;
    }
    const style = document.createElement('style');
    style.id = THEME_STYLE_ID;
    style.textContent = SMASHB_SHADOW_THEME_CSS;
    shadow.appendChild(style);
    injected = true;
  }

  return injected;
}

export const ElfsightGoogleReviews: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadScript, setShouldLoadScript] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadScript(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadScript(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadScript) return;
    loadElfsightScript();
  }, [shouldLoadScript]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !shouldLoadScript) return;

    if (injectIntoOpenShadowRoots(el)) return;
    if (typeof MutationObserver === 'undefined') return;

    const mo = new MutationObserver(() => {
      if (injectIntoOpenShadowRoots(el)) {
        mo.disconnect();
      }
    });

    mo.observe(el, { childList: true, subtree: true });

    const fallbackTimer = window.setTimeout(() => {
      injectIntoOpenShadowRoots(el);
      mo.disconnect();
    }, 10000);

    return () => {
      mo.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [shouldLoadScript]);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="smash-reviews-widget w-full min-h-[260px] overflow-x-clip text-left"
    >
      <div
        className={`elfsight-app-${ELFSIGHT_WIDGET_ID}`}
        data-elfsight-app-lazy=""
      />
    </div>
  );
};

export default ElfsightGoogleReviews;

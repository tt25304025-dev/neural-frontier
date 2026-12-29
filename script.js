/**
 * Neural Frontier — Main Application Coordinator
 */

import { TRACKS } from './data/lessons.js';
import { initHeroNeuralCanvas, initTrackVisualizations } from './js/visualizations.js';
import { initRoadmap } from './js/roadmap.js';
import { initLearningSystem } from './js/learning.js';

function renderTracks(onExploreTrack) {
  const container = document.getElementById('tracks-bento');
  if (!container) return;

  container.innerHTML = TRACKS.map((track) => {
    return `
      <article
        class="track-card ${track.featured ? 'is-featured' : ''} accent-${track.accentName}"
        data-track-id="${track.id}"
      >
        <div class="track-card-top">
          <div class="track-meta">
            <span class="mono track-num">${track.number}</span>
            <span class="mono track-range">${track.phaseRange}</span>
          </div>
          <h3>${track.title}</h3>
          <p class="track-tagline">${track.tagline}</p>
        </div>

        <div class="track-viz-wrap" aria-hidden="true">
          <canvas data-track-viz="${track.vizType}"></canvas>
        </div>

        <div class="track-card-body">
          <p class="track-desc">${track.description}</p>
          <p class="track-detail">${track.detail}</p>
          <ul class="track-topics" aria-label="${track.title} topics">
            ${track.topics.map((topic) => `<li class="mono">${topic}</li>`).join('')}
          </ul>
        </div>

        <div class="track-card-footer">
          <button type="button" class="track-explore-btn" data-explore-track="${track.id}">
            Inspect in Roadmap <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('[data-explore-track]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const trackId = btn.getAttribute('data-explore-track');
      if (onExploreTrack) onExploreTrack(trackId);
    });
  });
}

function initNavigation() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const navLinks = document.querySelectorAll('[data-nav-target]');

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setDrawerOpen(open) {
    if (!menuBtn || !drawer) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    menuBtn.classList.toggle('is-open', open);
    drawer.hidden = !open;
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (menuBtn.getAttribute('aria-expanded') !== 'true') return;
      setDrawerOpen(false);
      menuBtn.focus();
    });

    // The drawer is a mobile-only control: if the viewport grows past the
    // breakpoint while it is open, close it so aria-expanded never claims
    // an open menu that CSS has hidden.
    const desktopQuery = window.matchMedia('(min-width: 769px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setDrawerOpen(false);
    };
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', closeOnDesktop);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  // Active section indicator
  if ('IntersectionObserver' in window) {
    const sections = ['overview', 'tracks', 'roadmap', 'lab']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const isCurrent = link.getAttribute('data-nav-target') === id;
              link.classList.toggle('is-active', isCurrent);
              if (isCurrent) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

function initScrollReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const reduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  els.forEach((el) => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollReveals();

  let roadmapApi = null;
  const learningApi = initLearningSystem({
    onProgressChange: () => {
      if (roadmapApi) roadmapApi.refresh();
    }
  });

  renderTracks((trackId) => {
    if (roadmapApi) roadmapApi.filterByTrack(trackId);
    const roadmapEl = document.getElementById('roadmap');
    if (roadmapEl) {
      const reducedMotion =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      roadmapEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  });

  roadmapApi = initRoadmap({
    getCompletedDays: learningApi.getCompletedDays,
    onSelectLesson: (day) => learningApi.openDay(day)
  });

  initHeroNeuralCanvas(document.getElementById('hero-neural-canvas'));
  initTrackVisualizations();
});

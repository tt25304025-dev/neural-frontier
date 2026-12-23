/**
 * Neural Frontier — Interactive 365-Day Roadmap
 *
 * Preserves the 7-phase curriculum from ROADMAP.md.
 * Derives published/available/current/upcoming states strictly from data/lessons.js.
 */

import { LESSONS, ROADMAP_PHASES, TRACKS } from '../data/lessons.js';

export function initRoadmap({ getCompletedDays, onSelectLesson }) {
  const container = document.getElementById('roadmap-timeline');
  const filterBar = document.getElementById('roadmap-filters');
  if (!container) return;

  let activeFilter = 'all';
  const expandedPhases = new Set(['phase-1']);

  const publishedLessons = LESSONS.filter((l) => l.published);
  const latestPublishedDay = publishedLessons.reduce((max, l) => Math.max(max, l.day), 0);

  function getTrackTitle(trackId) {
    return TRACKS.find((t) => t.id === trackId)?.title || 'Core';
  }

  function getPhaseLessons(phase) {
    return publishedLessons.filter((l) => l.day >= phase.dayStart && l.day <= phase.dayEnd);
  }

  function getPhaseStatus(phase, phaseLessons, completedDays) {
    if (phaseLessons.length === 0) {
      return { key: 'upcoming', label: 'Upcoming' };
    }
    const allCompleted = phaseLessons.every((l) => completedDays.has(l.day));
    if (allCompleted) {
      return { key: 'completed', label: 'Completed by learner' };
    }
    const hasCurrent = phaseLessons.some((l) => l.day === latestPublishedDay);
    if (hasCurrent) {
      return { key: 'current', label: 'Current publication' };
    }
    return { key: 'available', label: 'Available' };
  }

  function renderFilters() {
    if (!filterBar) return;
    const filters = [
      { id: 'all', label: 'All Phases (7)' },
      { id: 'available', label: `Published (${publishedLessons.length})` },
      { id: 'upcoming', label: 'Upcoming' }
    ];

    filterBar.innerHTML = filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-btn ${activeFilter === f.id ? 'is-active' : ''}"
          data-roadmap-filter="${f.id}"
          aria-pressed="${activeFilter === f.id}"
        >${f.label}</button>`
      )
      .join('');

    filterBar.querySelectorAll('[data-roadmap-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-roadmap-filter');
        renderFilters();
        renderPhases();
      });
    });
  }

  function renderPhases() {
    const completedDays = getCompletedDays();

    const filtered = ROADMAP_PHASES.filter((phase) => {
      const phaseLessons = getPhaseLessons(phase);
      if (activeFilter === 'available') return phaseLessons.length > 0;
      if (activeFilter === 'upcoming') return phaseLessons.length === 0;
      return true;
    });

    container.innerHTML = filtered
      .map((phase) => {
        const phaseLessons = getPhaseLessons(phase);
        const status = getPhaseStatus(phase, phaseLessons, completedDays);
        const isExpanded = expandedPhases.has(phase.id);
        const totalSpan = phase.dayEnd - phase.dayStart + 1;
        const publishedPct = Math.round((phaseLessons.length / totalSpan) * 100);
        const dayRangeLabel = `Days ${String(phase.dayStart).padStart(3, '0')}–${String(phase.dayEnd).padStart(3, '0')}`;

        const lessonsHtml =
          phaseLessons.length > 0
            ? `<div class="phase-lessons">
                <p class="phase-sublabel">Published Lessons</p>
                <ul class="phase-lesson-list">
                  ${phaseLessons
                    .map((lesson) => {
                      const done = completedDays.has(lesson.day);
                      const isCurrent = lesson.day === latestPublishedDay;
                      const stateBadge = done
                        ? '<span class="status-pill status-completed">Completed</span>'
                        : isCurrent
                        ? '<span class="status-pill status-current">Current publication</span>'
                        : '<span class="status-pill status-available">Available</span>';
                      return `
                        <li>
                          <button type="button" class="phase-lesson-link" data-open-day="${lesson.day}">
                            <span class="mono">Day ${String(lesson.day).padStart(3, '0')}</span>
                            <span class="lesson-link-title">${lesson.title}</span>
                            ${stateBadge}
                          </button>
                        </li>`;
                    })
                    .join('')}
                </ul>
              </div>`
            : `<div class="phase-lessons is-upcoming">
                <p class="phase-sublabel">Upcoming Content</p>
                <p class="phase-upcoming-note">Scheduled for ${dayRangeLabel}. Lessons publish sequentially one day at a time.</p>
              </div>`;

        return `
          <article class="roadmap-item status-${status.key} ${isExpanded ? 'is-expanded' : ''}" data-phase-id="${phase.id}">
            <div class="roadmap-node" aria-hidden="true">
              <span>${phase.number}</span>
            </div>
            <div class="roadmap-card">
              <button
                type="button"
                class="roadmap-trigger"
                aria-expanded="${isExpanded}"
                aria-controls="phase-panel-${phase.id}"
                data-toggle-phase="${phase.id}"
              >
                <div class="roadmap-meta">
                  <span class="mono roadmap-days">${dayRangeLabel}</span>
                  <span class="roadmap-track-tag">${getTrackTitle(phase.trackId)}</span>
                  <span class="status-pill status-${status.key}">${status.label}</span>
                </div>
                <div class="roadmap-title-row">
                  <h3>Phase ${phase.number} — ${phase.title}</h3>
                  <span class="roadmap-chevron" aria-hidden="true"></span>
                </div>
                <p class="roadmap-summary">${phase.summary}</p>
                <div class="phase-progress-bar" aria-label="${phaseLessons.length} of ${totalSpan} days published">
                  <span style="width: ${Math.max(phaseLessons.length > 0 ? 4 : 0, publishedPct)}%"></span>
                </div>
              </button>

              <div class="roadmap-panel" id="phase-panel-${phase.id}" ${isExpanded ? '' : 'hidden'}>
                <div class="phase-objectives">
                  <p class="phase-sublabel">Learning Objectives</p>
                  <ul>
                    ${phase.objectives.map((obj) => `<li>${obj}</li>`).join('')}
                  </ul>
                </div>
                ${lessonsHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    container.querySelectorAll('[data-toggle-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-phase');
        if (expandedPhases.has(id)) {
          expandedPhases.delete(id);
        } else {
          expandedPhases.add(id);
        }
        renderPhases();
      });
    });

    container.querySelectorAll('[data-open-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const day = Number(btn.getAttribute('data-open-day'));
        if (onSelectLesson) onSelectLesson(day);
        const lab = document.getElementById('lab');
        if (lab) lab.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  renderFilters();
  renderPhases();

  return {
    refresh: renderPhases,
    filterByTrack(trackId) {
      activeFilter = 'all';
      ROADMAP_PHASES.forEach((p) => {
        if (p.trackId === trackId) expandedPhases.add(p.id);
      });
      renderFilters();
      renderPhases();
    }
  };
}

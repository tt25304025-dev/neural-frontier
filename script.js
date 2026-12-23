const missionStart = new Date('2026-12-23T00:00:00Z');
const today = new Date();
const elapsedDays = Math.floor((today - missionStart) / 86400000) + 1;
const missionDay = Math.min(365, Math.max(1, elapsedDays));

const progress = document.querySelector('.progress i');
if (progress) {
  progress.style.width = `${(missionDay / 365) * 100}%`;
}

const missionLabel = document.querySelector('.mission-card strong');
if (missionLabel) {
  missionLabel.textContent = `Day ${String(missionDay).padStart(3, '0')} / 365`;
}

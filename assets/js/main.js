// Main JS
document.getElementById('year').textContent = new Date().getFullYear();

// Example: enable tooltips if any are added later
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
[...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));

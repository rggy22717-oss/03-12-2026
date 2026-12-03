'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const checks = [...document.querySelectorAll('.evidence-list input[type="checkbox"]')];
  const key = 'devops-lab-evidence';
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    checks.forEach((input, index) => { input.checked = saved[index] === true; });
    checks.forEach(input => input.addEventListener('change', () => {
      localStorage.setItem(key, JSON.stringify(checks.map(item => item.checked)));
    }));
  } catch {
    // The checklist remains usable when browser storage is unavailable.
  }
});

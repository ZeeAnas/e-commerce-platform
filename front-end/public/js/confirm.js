document.addEventListener('DOMContentLoaded', () => {
    // For any form with class="needs-confirm", show a JS confirm() before submitting
    document.querySelectorAll('form.needs-confirm').forEach((form) => {
      form.addEventListener('submit', (e) => {
        const msg = form.dataset.confirmMessage || 'Are you sure?';
        if (!confirm(msg)) {
          e.preventDefault();
        }
      });
    });
  });
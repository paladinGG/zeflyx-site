document.querySelectorAll('[data-year]').forEach(function(el) {
  el.textContent = new Date().getFullYear();
});

var form = document.querySelector('[data-delete-form]');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var status = document.querySelector('[data-form-status]');
    if (status) {
      status.textContent = 'Your deletion request has been submitted. ZeFly will confirm via the email address you provided.';
      status.style.background = 'var(--primary-light)';
    }
    form.reset();
  });
}

(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  const fields = [
    {
      name: 'name',
      errorId: 'name-error',
      validate: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
    },
    {
      name: 'email',
      errorId: 'email-error',
      validate: (v) => {
        const value = v.trim();
        if (!value) return 'Email is required.';
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        return re.test(value) ? '' : 'Please enter a valid email.';
      },
    },
    {
      name: 'text',
      errorId: 'text-error',
      validate: (v) => (v.trim().length < 10 ? 'Message should be at least 10 characters.' : ''),
    },
  ];

  const getEl = (id) => document.getElementById(id);

  const showError = (field, message) => {
    const input = getEl(field.name);
    const errorEl = getEl(field.errorId);
    if (!input || !errorEl) return;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    errorEl.textContent = message;
  };

  const validateField = (field) => {
    const input = getEl(field.name);
    if (!input) return '';
    const message = field.validate(input.value);
    showError(field, message);
    return message;
  };

  fields.forEach((field) => {
    const input = getEl(field.name);
    if (!input) return;
    input.addEventListener('blur', () => validateField(field));
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });

  const setStatus = (state, message) => {
    if (!status) return;
    if (state) status.dataset.state = state;
    else delete status.dataset.state;
    status.textContent = message || '';
  };

  const isConfigured = () => !form.action.includes('YOUR_FORM_ID');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Honeypot check
    const honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value) return;

    const errors = fields.map(validateField).filter(Boolean);
    if (errors.length > 0) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      setStatus('error', 'Please fix the errors above and try again.');
      return;
    }

    if (!isConfigured()) {
      setStatus(
        'error',
        'Contact form is not yet configured. Please email anawbahorov@gmail.com directly.',
      );
      return;
    }

    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    setStatus(null, 'Sending…');

    try {
      const response = await fetch(form.action, {
        method: form.method || 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        form.reset();
        fields.forEach((field) => showError(field, ''));
        setStatus('success', 'Thanks! Your message has been sent.');
      } else {
        const data = await response.json().catch(() => ({}));
        const message =
          (data.errors && data.errors.map((e) => e.message).join(', ')) ||
          'Something went wrong. Please try again later.';
        setStatus('error', message);
      }
    } catch (err) {
      setStatus('error', 'Network error. Please check your connection and try again.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
    }
  });
})();

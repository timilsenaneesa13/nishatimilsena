/**
 * Contact Form Module
 * Frontend validation for contact forms
 */

export function initContact() {
  const forms = document.querySelectorAll('.contact-form');
  forms.forEach(form => initForm(form));
}

function initForm(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    const success = form.querySelector('.form-success');
    if (success) {
      success.classList.remove('hidden');
      success.textContent = 'Thank you for your message. I will respond within 2–3 business days.';
    }
    form.reset();
  });

  form.querySelectorAll('.form-input, .form-textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  });
}

function validateForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    if (!validateField(field)) valid = false;
  });
  return valid;
}

function validateField(field) {
  const value = field.value.trim();
  let error = '';

  if (field.hasAttribute('required') && !value) {
    error = 'This field is required.';
  } else if (field.type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) error = 'Please enter a valid email address.';
  } else if (field.name === 'phone' && value) {
    const phoneRegex = /^[\d\s+\-()]{7,20}$/;
    if (!phoneRegex.test(value)) error = 'Please enter a valid phone number.';
  }

  const errorEl = field.parentElement.querySelector('.form-error');
  field.classList.toggle('error', !!error);
  field.setAttribute('aria-invalid', String(!!error));

  if (error) {
    if (errorEl) {
      errorEl.textContent = error;
    } else {
      const span = document.createElement('span');
      span.className = 'form-error';
      span.textContent = error;
      span.setAttribute('role', 'alert');
      field.after(span);
    }
  } else if (errorEl) {
    errorEl.remove();
  }

  return !error;
}

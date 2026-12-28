const form = document.getElementById('contact-form');

if (form.elements.access_key.value) {
  document.getElementById('contact-form-section').hidden = false;

  const captcha = document.createElement('script');
  captcha.src = 'https://web3forms.com/client/script.js';
  document.body.appendChild(captcha);

  const status = form.querySelector('.form-status');
  const button = form.querySelector('button');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (!data.get('h-captcha-response')) {
      status.textContent = 'Please complete the captcha. If you do not see one, write to us by email.';
      return;
    }

    button.disabled = true;
    status.textContent = 'Sending...';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      status.textContent = 'Thank you, your message has been sent.';
    } catch (err) {
      console.error(err);
      status.textContent = 'The message was not sent. Please try again or write to us by email.';
    }
    if (window.hcaptcha) window.hcaptcha.reset();
    button.disabled = false;
  });
}

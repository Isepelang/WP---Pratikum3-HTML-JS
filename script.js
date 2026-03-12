const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

darkToggleBtn.addEventListener('click', function () {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    darkToggleBtn.textContent = '☀️ Light';
  } else {
    darkToggleBtn.textContent = '🌙 Dark';
  }
});

const navLinks = document.querySelectorAll('.navbar__links a');

navLinks.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const contactForm = document.querySelector('#contact-form');
const feedback = document.querySelector('#form-feedback');
const inputNama = document.querySelector('input[name="Nama"]');
const inputEmail = document.querySelector('input[name="Email"]');
const inputPesan = document.querySelector('textarea[name="Pesan"]');

contactForm.addEventListener('submit', function (event) {
  let valid = true;

  if (
    inputNama.value.trim() === '' ||
    inputEmail.value.trim() === '' ||
    inputPesan.value.trim() === ''
  ) {
    event.preventDefault();
    feedback.textContent = '⚠️ Semua wajib diisi!';
    valid = false;
  } else if (!inputEmail.value.includes('@')) {
    event.preventDefault();
    feedback.textContent = '⚠️ Email tidak valid, lupa @ ya?';
    valid = false;
  }

  if (valid) {
    feedback.textContent = '✅ Pesan siap dikirim!';
    feedback.className = 'feedback-success';
  } else {
    feedback.className = 'feedback-error';
  }
  feedback.style.display = 'block';
});

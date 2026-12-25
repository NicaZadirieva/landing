const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Открыть меню' : 'Закрыть меню');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Открыть меню');
  });
});

document.querySelectorAll('.faq-list details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-list details[open]').forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const form = document.querySelector('#inquiry-form');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Заявка на проект от ${data.get('name')}`);
  const body = encodeURIComponent(
    `Имя: ${data.get('name')}\nПочта: ${data.get('email')}\nУслуга: ${data.get('service')}\n\n${data.get('message')}`,
  );
  const feedback = form.querySelector('.form-feedback');
  feedback.textContent = 'Откроется почтовое приложение с заполненной заявкой.';
  window.location.href = `mailto:hello@alexmorgan.dev?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = String(new Date().getFullYear());

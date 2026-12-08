const params = new URLSearchParams(location.search);
const route = params.get('route');
if (route) { const field = document.querySelector('#walk-area'); if (field && field.value === '') field.value = route; }
const form = document.querySelector('.request-form');
form?.addEventListener('submit', (event) => {
  const endpoint = new URL(form.action).pathname;
  if (endpoint.includes('your-email@example.com')) {
    event.preventDefault();
    const status = document.querySelector('#form-status');
    status.textContent = 'Для отправки замените адрес your-email@example.com в action формы на свою почту. Инструкция — в README.md.';
  }
});

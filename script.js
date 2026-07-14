document.getElementById('leadForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = `Заявка в Uni Kallen AI

Имя: ${document.getElementById('name').value}
Контакт: ${document.getElementById('contactValue').value}
Задача: ${document.getElementById('task').value}`;
  const note = document.getElementById('note');
  try {
    await navigator.clipboard.writeText(text);
    note.textContent = 'Заявка скопирована. Вставьте её в Telegram или email.';
  } catch {
    note.textContent = text;
  }
});

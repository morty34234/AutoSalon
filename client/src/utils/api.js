const API_URL = 'https://autopremium-salimovazat.msk1.amvera.tech/api';

// 1. Загрузка каталога
export async function fetchCars(filters = {}) {
  const params = new URLSearchParams();
  if (filters.make) params.append('make', filters.make);
  if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);

  const res = await fetch(`${API_URL}/cars?${params.toString()}`);
  if (!res.ok) throw new Error('Ошибка загрузки каталога');
  return res.json();
}

// 2. Загрузка одной машины
export async function fetchCarById(id) {
  const res = await fetch(`${API_URL}/cars/${id}`);
  if (!res.ok) throw new Error('Автомобиль не найден');
  return res.json();
}

// 3. Заявка с карточки автомобиля
export async function submitLead(carId, name, phone) {
  const res = await fetch(`${API_URL}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ carId, name, phone }),
  });
  if (!res.ok) throw new Error('Ошибка отправки заявки');
  return res.json();
}

// 4. Заявка с формы на странице контактов
export async function submitContactForm(name, phone) {
  const res = await fetch(`${API_URL}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone }),
  });
  if (!res.ok) throw new Error('Ошибка отправки формы');
  return res.json();
}
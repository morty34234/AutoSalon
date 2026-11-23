const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'super_secret_key_for_student_project';

// --- АУТЕНТИФИКАЦИЯ ---

// Регистрация
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Заполните все поля' });

  try {
    const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (existing) return res.status(400).json({ error: 'Пользователь уже существует' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const info = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)').run(name, email, hashedPassword);
    const token = jwt.sign({ id: info.lastInsertRowid }, JWT_SECRET, { expiresIn: '24h' });
    
    res.status(201).json({ token, user: { id: info.lastInsertRowid, name, email } });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка сервера при регистрации' });
  }
});

// Вход
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ error: 'Неверный email или пароль' });
    }
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка сервера при входе' });
  }
});

// --- КАТАЛОГ АВТОМОБИЛЕЙ ---

app.get('/api/cars', (req, res) => {
  const { make, maxPrice } = req.query;
  let sql = 'SELECT * FROM cars WHERE 1=1';
  const params = [];
  
  if (make) { sql += ' AND make = ?'; params.push(make); }
  if (maxPrice) { sql += ' AND price <= ?'; params.push(Number(maxPrice)); }
  
  try {
    const cars = db.prepare(sql).all(...params);
    res.json(cars);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при загрузке каталога' });
  }
});

app.get('/api/cars/:id', (req, res) => {
  const car = db.prepare('SELECT * FROM cars WHERE id = ?').get(req.params.id);
  if (!car) return res.status(404).json({ error: 'Автомобиль не найден' });
  res.json(car);
});

// --- ЗАЯВКИ ---

app.post('/api/leads', (req, res) => {
  const { carId, name, phone } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'Заполните имя и телефон' });
  
  try {
    const info = db.prepare('INSERT INTO leads (carId, name, phone) VALUES (?, ?, ?)').run(carId || null, name, phone);
    res.status(201).json({ id: info.lastInsertRowid, success: true });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка при создании заявки' });
  }
});

// --- ЛИЧНЫЙ КАБИНЕТ (МОИ ЗАЯВКИ) ---

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; 
  
  if (!token) return res.status(401).json({ error: 'Требуется авторизация' });
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Неверный токен' });
    req.user = user;
    next();
  });
};

app.get('/api/my-leads', authenticateToken, (req, res) => {
  const user = db.prepare('SELECT name FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
  
  const leads = db.prepare(`
    SELECT leads.*, cars.make, cars.model 
    FROM leads 
    LEFT JOIN cars ON leads.carId = cars.id 
    WHERE leads.name = ?
    ORDER BY leads.createdAt DESC
  `).all(user.name);
  
  res.json(leads);
});

// --- ЗАПУСК СЕРВЕРА ---
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
const Database = require('better-sqlite3');
const db = new Database('/data/autosalon.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS cars (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    make TEXT, model TEXT, year INTEGER,
    price INTEGER, mileage INTEGER,
    imageUrl TEXT, description TEXT
  );
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    carId INTEGER, name TEXT, phone TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  -- Новая таблица пользователей
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const count = db.prepare('SELECT COUNT(*) as c FROM cars').get().c;
if (count === 0) {
  const insert = db.prepare('INSERT INTO cars (make, model, year, price, mileage, imageUrl, description) VALUES (?, ?, ?, ?, ?, ?, ?)');
  insert.run('Toyota', 'Camry', 2022, 2800000, 35000, 'https://carsweek.ru/upload/resize_cache/iblock/ea7/1200_900_1/4vq82xtlx1tfwtz9qxzr76zxtqqosu11.jpg', 'Отличное состояние, один владелец.');
  insert.run('BMW', 'X5', 2021, 5500000, 60000, 'https://platform.cstatic-images.com/xxlarge/in/v2/stock_photos/f40ffbad-2834-477b-8033-450393eb06c6/5533e1a1-5f66-44e5-ab3b-3573cde5a261.png', 'Полная комплектация, обслуживание у дилера.');
  insert.run('Kia', 'Rio', 2023, 1800000, 12000, 'https://www.pragmaticar.ru/uploads/model-colors/6aa6d7d9e6a13e55a38216679dc865dd.png', 'Практически новый автомобиль.');
  insert.run('Toyota', 'RAV4', 2020, 3200000, 85000, 'https://platform.cstatic-images.com/in/v2/stock_photos/8c6c4cec-6def-4348-b21c-c77ebf815849/c64879ea-df7e-4449-82fd-97b59fcd6744.png', 'Надежный кроссовер, зимняя резина в подарок.');
  console.log('База данных инициализирована тестовыми данными.');
}

module.exports = db;
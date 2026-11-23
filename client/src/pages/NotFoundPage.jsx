import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1 style={{ fontSize: '3rem', margin: '0' }}>404</h1>
      <p style={{ fontSize: '1.2rem', color: '#666' }}>Страница не найдена</p>
      <Link to="/" style={{ color: '#007bff' }}>Вернуться на главную</Link>
    </div>
  );
}
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchCarById, submitLead } from '../utils/api';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

export default function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Состояние для формы
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | loading | success | error

  useEffect(() => {
    setLoading(true);
    fetchCarById(id)
      .then(setCar)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('loading');
    try {
      await submitLead(car.id, name, phone);
      setSubmitStatus('success');
      setName('');
      setPhone('');
    } catch (err) {
      setSubmitStatus('error');
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!car) return <ErrorMessage message="Автомобиль не найден" />;

  return (
    <div>
      <Link to="/catalog" style={{ display: 'inline-block', marginBottom: '20px', color: '#007bff', textDecoration: 'none' }}>
        &larr; Назад в каталог
      </Link>
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <img src={car.imageUrl} alt={`${car.make} ${car.model}`} style={{ width: '500px', maxWidth: '100%', borderRadius: '8px', objectFit: 'cover' }} />
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1>{car.make} {car.model}</h1>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }}>{car.price.toLocaleString()} ₽</p>
          <ul style={{ listStyle: 'none', padding: 0, lineHeight: '1.8' }}>
            <li><strong>Год выпуска:</strong> {car.year}</li>
            <li><strong>Пробег:</strong> {car.mileage.toLocaleString()} км</li>
            <li><strong>Описание:</strong> {car.description}</li>
          </ul>
          
          <div style={{ marginTop: '30px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>Оставить заявку на тест-драйв</h3>
            {submitStatus === 'success' ? (
              <p style={{ color: 'green', fontWeight: 'bold' }}>Заявка успешно отправлена! Мы свяжемся с вами.</p>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
                <input 
                  type="text" 
                  placeholder="Ваше имя" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                  style={{ padding: '8px' }}
                />
                <input 
                  type="tel" 
                  placeholder="Телефон" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  required 
                  style={{ padding: '8px' }}
                />
                <button 
                  type="submit" 
                  disabled={submitStatus === 'loading'}
                  style={{ background: '#28a745', color: '#fff', border: 'none', padding: '10px', fontSize: '1rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  {submitStatus === 'loading' ? 'Отправка...' : 'Отправить'}
                </button>
                {submitStatus === 'error' && <p style={{ color: 'red', margin: 0 }}>Ошибка при отправке. Попробуйте еще раз.</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
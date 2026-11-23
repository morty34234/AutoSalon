import { Link } from 'react-router-dom';
import { useCars } from '../hooks/useCars';
import CarCard from '../components/CarCard';
import Loader from '../components/Loader';
import '../styles/HomePage.css';

export default function HomePage() {
  const { cars, loading } = useCars({});
  const popularCars = cars.slice(0, 3);

  return (
    <div>
    
      <section className="hero-section">
        <h1 className="hero-title">
          Найдите автомобиль <br />
          <span className="hero-highlight">своей мечты</span>
        </h1>
        <p className="hero-subtitle">
          Более 100 проверенных автомобилей с гарантией. Прозрачная история, выгодные условия кредитования и трейд-ин.
        </p>
        <div className="hero-actions">
          <Link to="/catalog" className="btn-primary">Смотреть каталог</Link>
          <Link to="/contacts" className="btn-outline">Связаться с нами</Link>
        </div>
      </section>

    
      <h2 className="section-title">Почему выбирают нас?</h2>
      <section className="features-grid">
        <div className="feature-card">
          <h3 className="feature-title">Гарантия качества</h3>
          <p className="feature-text">Каждый автомобиль проходит тщательную диагностику по 150 пунктам перед продажей.</p>
        </div>
        <div className="feature-card">
          <h3 className="feature-title">Выгодный кредит</h3>
          <p className="feature-text">Одобрение за 15 минут. Ставка от 4.9% и первоначальный взнос от 0%.</p>
        </div>
        <div className="feature-card">
          <h3 className="feature-title">Трейд-ин</h3>
          <p className="feature-text">Обменяйте свой старый автомобиль на новый с доплатой. Оценка бесплатно.</p>
        </div>
      </section>

      <section className="popular-section">
        <h2 className="section-title">Популярные предложения</h2>
        {loading ? (
          <Loader />
        ) : (
          <div className="popular-grid">
            {popularCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/catalog" className="btn-outline" style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}>
            Показать все автомобили
          </Link>
        </div>
      </section>

      <section className="cta-section">
        <h2 className="cta-title">Не нашли подходящий вариант?</h2>
        <p className="cta-text">Оставьте заявку, и наш специалист подберет автомобиль под ваши требования и бюджет.</p>
        <Link to="/contacts" className="btn-white">Оставить заявку</Link>
      </section>
    </div>
  );
}
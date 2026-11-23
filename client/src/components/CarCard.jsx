import { Link } from 'react-router-dom';
import '../styles/CarCard.css';

export default function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-image-container">
        <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="car-image" />
        <span className="car-badge">В наличии</span>
      </div>
      
      <div className="car-content">
        <h3 className="car-title">{car.make} {car.model}</h3>
        <p className="car-details">{car.year} год • {car.mileage.toLocaleString()} км</p>
        <p className="car-price">{car.price.toLocaleString()} ₽</p>
        <Link to={`/cars/${car.id}`} className="car-button">
          Подробнее
        </Link>
      </div>
    </div>
  );
}
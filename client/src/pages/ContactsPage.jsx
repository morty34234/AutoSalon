import { useState } from 'react';
import { submitContactForm } from '../utils/api';
import '../styles/ContactsPage.css';

export default function ContactsPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('idle'); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitContactForm(name, phone);
      setStatus('success');
      setName('');
      setPhone('');
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>Свяжитесь с нами</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
        Оставьте заявку на консультацию, и наш менеджер свяжется с вами в течение 15 минут.
      </p>

      <div className="contacts-layout">
        {/* Левая колонка: контакты и форма */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          <div className="contact-card">
            <h2 className="contact-title">Наши контакты</h2>
            
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-info">
                <h4>Адрес автосалона</h4>
                <p>г. Казань, проспект Победы, д. 151</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-info">
                <h4>Телефон</h4>
                <p>+7 (999) 123-45-67</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-info">
                <h4>Email</h4>
                <p>info@autopremium.ru</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <div className="contact-info">
                <h4>Режим работы</h4>
                <p>Ежедневно с 09:00 до 21:00</p>
              </div>
            </div>
          </div>

          <div className="contact-card">
            <h2 className="contact-title">Оставить заявку</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Ваше имя</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                  placeholder="Иван Иванов"
                />
              </div>
              <div className="form-group">
                <label>Телефон</label>
                <input 
                  type="tel" 
                  className="form-control" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  required 
                  placeholder="+7 (999) 000-00-00"
                />
              </div>
              <button type="submit" className="submit-btn" disabled={status === 'loading'}>
                {status === 'loading' ? 'Отправка...' : 'Отправить заявку'}
              </button>
              
              {status === 'success' && (
                <div className="success-message">
                  ✅ Спасибо! Ваша заявка принята, мы скоро перезвоним.
                </div>
              )}
              {status === 'error' && (
                <div style={{ color: 'red', marginTop: '10px', textAlign: 'center' }}>
                  Ошибка при отправке. Попробуйте позже.
                </div>
              )}
            </form>
          </div>

        </div>
        {/* Правая колонка: Карта */}
        <div className="map-container">
          <iframe 
            src="https://yandex.ru/map-widget/v1/?ll=49.218290%2C55.787827&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgo0ODkzODY3NjY2EnzQoNC-0YHRgdC40Y8sINCg0LXRgdC_0YPQsdC70LjQutCwINCi0LDRgtCw0YDRgdGC0LDQvSAo0KLQsNGC0LDRgNGB0YLQsNC9KSwg0JrQsNC30LDQvdGMLCDQv9GA0L7RgdC_0LXQutGCINCf0L7QsdC10LTRiywgMTUxIgoNh99EQhW8Jl9C&z=16" 
            title="Карта автосалона"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}
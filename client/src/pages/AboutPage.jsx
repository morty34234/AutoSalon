import '../styles/AboutPage.css';

export default function AboutPage() {
  return (
    <div>
    
      <section className="about-hero">
        <h1 className="about-title">О компании AutoPremium</h1>
        <p className="about-subtitle">
          Мы делаем покупку автомобиля простой, прозрачной и безопасной. Более 10 лет мы помогаем нашим клиентам находить идеальные машины.
        </p>
      </section>

      {/* 2. Статистика */}
      <section className="stats-section">
        <div className="stat-card">
          <div className="stat-number">10+</div>
          <div className="stat-label">Лет на рынке</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">5000+</div>
          <div className="stat-label">Довольных клиентов</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">150+</div>
          <div className="stat-label">Авто в наличии</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Поддержка клиентов</div>
        </div>
      </section>

      {/* 3. История */}
      <section className="story-section">
        <img 
          src="https://images.unsplash.com/photo-1555626906-fcf10d6851b4?auto=format&fit=crop&q=80&w=800" 
          alt="Наш автосалон" 
          className="story-image" 
        />
        <div className="story-content">
          <h2>Наша история</h2>
          <p>
            Компания AutoPremium была основана в 2014 году с простой идеей: покупка подержанного автомобиля не должна быть лотереей. 
          </p>
          <p>
            Мы начинали с небольшого шоурума на 5 машин. Сегодня мы — один из крупнейших дилерских центров в регионе, предлагающий более 150 автомобилей с полной юридической и технической проверкой.
          </p>
          <p>
            Каждый автомобиль, который попадает в наш салон, проходит диагностику по 150 пунктам. Мы не продаем битые машины, автомобили с залогами или скрученным пробегом.
          </p>
        </div>
      </section>

      {/* 4. Ценности */}
      <section className="values-section">
        <h2 className="section-title">Наши принципы</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3 className="value-title">Честность</h3>
            <p className="value-text">Мы предоставляем полную историю автомобиля (VIN-отчет, сервисная книжка) до подписания договора.</p>
          </div>
          <div className="value-card">
            <h3 className="value-title">Качество</h3>
            <p className="value-text">Только проверенные автомобили. Если машина не проходит нашу диагностику, она не попадает в продажу.</p>
          </div>
          <div className="value-card">
            <h3 className="value-title">Забота</h3>
            <p className="value-text">Мы остаемся на связи после покупки. Помогаем с оформлением страховки, постановкой на учет и первым ТО.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login'); 
      return;
    }

    const token = localStorage.getItem('token');
    fetch('http://localhost:3001/api/my-leads', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error('Ошибка загрузки');
        return res.json();
      })
      .then(data => setLeads(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  if (loading) return <Loader />;

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Личный кабинет</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>Здравствуйте, {user?.name}!</p>
      
      <div className="contact-card">
        <h2 className="contact-title">Мои заявки</h2>
        {leads.length === 0 ? (
          <p>У вас пока нет заявок. <Link to="/catalog" style={{ color: 'var(--primary)' }}>Перейти в каталог</Link></p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                <th style={{ padding: '10px' }}>Автомобиль</th>
                <th style={{ padding: '10px' }}>Дата</th>
                <th style={{ padding: '10px' }}>Статус</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '10px' }}>{lead.make ? `${lead.make} ${lead.model}` : 'Общая заявка'}</td>
                  <td style={{ padding: '10px' }}>{new Date(lead.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding: '10px' }}><span style={{ background: '#dcfce7', color: '#166534', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>Новая</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../app/api';
import Button from '../../components/Button/Button';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get('/auth/me');
        setUser(response.data.data);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    navigate('/login', { replace: true });
  };

  if (loading) {
    return (
      <div className="home-page">
        <div className="home-card">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-card">
        <h1 className="home-title">Welcome to Hamro Service</h1>
        {user && (
          <div className="user-info">
            <p className="user-email">Email: {user.email}</p>
            {user.name && <p className="user-name">Name: {user.name}</p>}
          </div>
        )}
        <Button onClick={handleLogout} variant="primary">
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Home;


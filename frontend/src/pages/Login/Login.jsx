import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthCard from '../../components/AuthCard/AuthCard';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import SocialLogin from '../../components/SocialLogin/SocialLogin';
import api from '../../app/api';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toastError, setToastError] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (toastError) {
      setToastError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    setToastError('');

    try {
      const response = await api.post('/auth/login', formData);
      const { token } = response.data.data;

      localStorage.setItem('auth_token', token);
      navigate('/home', { replace: true });
    } catch (error) {
      const message =
        error.response?.data?.message || 'Login failed. Please try again.';
      setToastError(message);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.email && formData.password && !Object.keys(errors).length;

  return (
    <div className="login-page">
      {toastError && (
        <div className="toast toast-error" role="alert">
          {toastError}
        </div>
      )}
      <div className="login-container">
        <AuthCard
          logo="Hamro Service"
          title="Login"
          subtitle=""
        >
          <form onSubmit={handleSubmit} className="auth-form">
            <Input
              type="email"
              name="email"
              label="Email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="username@gmail.com"
              required
            />

            <div className="password-input-wrapper">
              <Input
                type={showPassword ? 'text' : 'password'}
                name="password"
                label="Password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                placeholder="Password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {showPassword ? (
                    <>
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </>
                  ) : (
                    <>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </>
                  )}
                </svg>
              </button>
            </div>

            <div className="forgot-password">
              <Link to="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            <Button type="submit" loading={loading} disabled={!isFormValid}>
              Sign in
            </Button>

            <SocialLogin />

            <p className="auth-switch">
              Don't have an account yet?{' '}
              <Link to="/signup" className="auth-link">
                Register now
              </Link>
            </p>
          </form>
        </AuthCard>
        <div className="login-illustration">
          <div className="illustration-placeholder">
            <div className="character-silhouette"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;


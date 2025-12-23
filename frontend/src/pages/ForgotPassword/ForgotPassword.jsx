import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthCard from '../../components/AuthCard/AuthCard';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import api from '../../app/api';
import './ForgotPassword.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Invalid email format');
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.post('/auth/forgot-password', { email });
      setSuccess(true);
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to send reset email. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="forgot-password-page">
        <AuthCard logo="Hamro Service" title="Check Your Email" subtitle="">
          <div className="success-message">
            <p className="success-text">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <p className="success-subtext">
              Please check your email and click the link to reset your password.
            </p>
            <Link to="/login" className="back-to-login">
              Back to Login
            </Link>
          </div>
        </AuthCard>
      </div>
    );
  }

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <AuthCard logo="Hamro Service" title="Forgot Password" subtitle="">
          <form onSubmit={handleSubmit} className="auth-form">
            <p className="forgot-instruction">
              Enter your email address and we'll send you a link to reset your password.
            </p>

            <Input
              type="email"
              name="email"
              label="Email"
              value={email}
              onChange={handleChange}
              error={error}
              placeholder="username@gmail.com"
              required
            />

            <Button type="submit" loading={loading} disabled={!email.trim()}>
              Send Reset Link
            </Button>

            <p className="auth-switch">
              Remember your password?{' '}
              <Link to="/login" className="auth-link">
                Sign in
              </Link>
            </p>
          </form>
        </AuthCard>
        <div className="forgot-illustration">
          <div className="illustration-placeholder">
            <div className="character-silhouette"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;


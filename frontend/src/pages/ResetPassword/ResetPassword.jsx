import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import AuthCard from '../../components/AuthCard/AuthCard';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import api from '../../app/api';
import './ResetPassword.css';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toastError, setToastError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setToastError('Invalid or missing reset token');
    }
  }, [token]);

  const validate = () => {
    const newErrors = {};

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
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

    if (!token) {
      setToastError('Invalid reset token');
      return;
    }

    if (!validate()) {
      return;
    }

    setLoading(true);
    setToastError('');

    try {
      await api.post('/auth/reset-password', {
        token,
        password: formData.password,
      });
      setSuccess(true);
      setTimeout(() => {
        navigate('/login', { replace: true });
      }, 3000);
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to reset password. Please try again.';
      setToastError(message);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="reset-password-page">
        <AuthCard logo="Hamro Service" title="Invalid Link" subtitle="">
          <div className="error-message">
            <p>The password reset link is invalid or has expired.</p>
            <Link to="/forgot-password" className="auth-link">
              Request a new reset link
            </Link>
          </div>
        </AuthCard>
      </div>
    );
  }

  if (success) {
    return (
      <div className="reset-password-page">
        <AuthCard logo="Hamro Service" title="Password Reset Successful" subtitle="">
          <div className="success-message">
            <p className="success-text">
              Your password has been successfully reset!
            </p>
            <p className="success-subtext">
              Redirecting to login page...
            </p>
            <Link to="/login" className="back-to-login">
              Go to Login
            </Link>
          </div>
        </AuthCard>
      </div>
    );
  }

  const isFormValid =
    formData.password &&
    formData.confirmPassword &&
    formData.password === formData.confirmPassword &&
    formData.password.length >= 8 &&
    !Object.keys(errors).length;

  return (
    <div className="reset-password-page">
      {toastError && (
        <div className="toast toast-error" role="alert">
          {toastError}
        </div>
      )}
      <div className="reset-password-container">
        <AuthCard logo="Hamro Service" title="Reset Password" subtitle="">
          <form onSubmit={handleSubmit} className="auth-form">
            <p className="reset-instruction">
              Enter your new password below.
            </p>

            <div className="password-input-wrapper">
              <Input
                type={showPassword ? 'text' : 'password'}
                name="password"
                label="New Password"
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

            <div className="password-input-wrapper">
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                label="Confirm New Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={errors.confirmPassword}
                placeholder="Confirm Password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {showConfirmPassword ? (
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

            <Button type="submit" loading={loading} disabled={!isFormValid}>
              Reset Password
            </Button>

            <p className="auth-switch">
              <Link to="/login" className="auth-link">
                Back to Login
              </Link>
            </p>
          </form>
        </AuthCard>
        <div className="reset-illustration">
          <div className="illustration-placeholder">
            <div className="character-silhouette"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;


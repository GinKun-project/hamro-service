import './AuthCard.css';

const AuthCard = ({ title, subtitle, logo, children }) => {
  return (
    <div className="auth-card">
      <div className="auth-card-header">
        {logo && <div className="auth-card-logo">{logo}</div>}
        <h1 className="auth-card-title">{title}</h1>
        {subtitle && <p className="auth-card-subtitle">{subtitle}</p>}
      </div>
      <div className="auth-card-body">{children}</div>
    </div>
  );
};

export default AuthCard;


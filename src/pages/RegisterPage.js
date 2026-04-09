import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', email: '', password: '', password2: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = 'Username is required.';
    else if (form.username.length < 3) errs.username = 'Username must be at least 3 characters.';

    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email.';

    if (!form.password) errs.password = 'Password is required.';
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    else if (!/(?=.*[A-Z])(?=.*[0-9])/.test(form.password))
      errs.password = 'Include at least one uppercase letter and one number.';

    if (!form.password2) errs.password2 = 'Please confirm your password.';
    else if (form.password !== form.password2) errs.password2 = 'Passwords do not match.';

    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    try {
      await register(form.username, form.email, form.password, form.password2);
      navigate('/dashboard');
    } catch (err) {
      const data = err.response?.data;
      if (data) {
        const fieldErrors = {};
        Object.entries(data).forEach(([key, val]) => {
          if (key in form) fieldErrors[key] = Array.isArray(val) ? val[0] : val;
          else setApiError(Array.isArray(val) ? val[0] : val);
        });
        setErrors(fieldErrors);
      } else {
        setApiError('Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const p = form.password;
    if (!p) return null;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    if (score <= 1) return { label: 'Weak', cls: 'weak', width: '25%' };
    if (score === 2) return { label: 'Fair', cls: 'fair', width: '50%' };
    if (score === 3) return { label: 'Good', cls: 'good', width: '75%' };
    return { label: 'Strong', cls: 'strong', width: '100%' };
  };

  const strength = getPasswordStrength();

  return (
    <div className="auth-container">
      <div className="auth-bg"></div>
      <div className="auth-card">
        <div className="auth-logo">
          <span className="lock-icon">🛡️</span>
        </div>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join our secure platform today</p>

        {apiError && (
          <div className="alert alert-error" role="alert">
            <span className="alert-icon">⚠️</span> {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className={`form-group ${errors.username ? 'has-error' : ''}`}>
            <label htmlFor="username">Username</label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input id="username" name="username" type="text"
                placeholder="Choose a username" value={form.username} onChange={handleChange} />
            </div>
            {errors.username && <span className="field-error">{errors.username}</span>}
          </div>

          <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon">📧</span>
              <input id="email" name="email" type="email"
                placeholder="you@example.com" value={form.email} onChange={handleChange} />
            </div>
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className={`form-group ${errors.password ? 'has-error' : ''}`}>
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔑</span>
              <input id="password" name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password" value={form.password} onChange={handleChange} />
              <button type="button" className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {strength && (
              <div className="password-strength">
                <div className="strength-bar">
                  <div className={`strength-fill ${strength.cls}`} style={{ width: strength.width }}></div>
                </div>
                <span className={`strength-label ${strength.cls}`}>{strength.label}</span>
              </div>
            )}
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          <div className={`form-group ${errors.password2 ? 'has-error' : ''}`}>
            <label htmlFor="password2">Confirm Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔐</span>
              <input id="password2" name="password2"
                type={showPassword ? 'text' : 'password'}
                placeholder="Repeat your password" value={form.password2} onChange={handleChange} />
            </div>
            {errors.password2 && <span className="field-error">{errors.password2}</span>}
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <span className="btn-spinner"></span> : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;

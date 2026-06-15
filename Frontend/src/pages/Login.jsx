import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(isLogin ? 'Connexion réussie ! Bienvenue chez BeautyLux ✨' : 'Compte créé avec succès !');
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-card__logo">
          Beauty<span>Lux</span>
        </Link>
        <h1>{isLogin ? 'Connexion' : 'Créer un compte'}</h1>
        <p className="auth-card__subtitle">
          {isLogin ? 'Accédez à votre espace personnel' : 'Rejoignez la communauté BeautyLux'}
        </p>

        {message && <div className="auth-card__success">{message}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="auth-form__group">
              <label htmlFor="name">Nom complet</label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Votre nom"
              />
            </div>
          )}
          <div className="auth-form__group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="vous@email.com"
            />
          </div>
          <div className="auth-form__group">
            <label htmlFor="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn--primary auth-form__submit">
            {isLogin ? 'Se connecter' : "S'inscrire"}
          </button>
        </form>

        <p className="auth-card__toggle">
          {isLogin ? "Pas encore de compte ?" : 'Déjà un compte ?'}
          <button onClick={() => { setIsLogin(!isLogin); setMessage(''); }}>
            {isLogin ? "S'inscrire" : 'Se connecter'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;

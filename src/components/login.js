import React from 'react';
import './css/login.css';
import logo from '../assets/Logo.png';

function Login({ onLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login - in real app, you'd validate credentials
    onLogin();
  };

  return (
    <div className='logincontainer'>
      <div className="login-card">
        {/* Partie gauche - Illustration */}
        <div className="left-section">
          <div className="logo">
            <img src={logo} alt="Logo" className="logo-img" />
          </div>
          <div className="welcome-text">
            <h3>Connectez-vous à votre compte pour profiter pleinement de l'expérience utilisateur</h3>
            <p>Astuce : créez un compte pour accéder aux fonctionnalités Premium</p>
          </div>
        </div>

        {/* Partie droite - Formulaire */}
        <div className="right-section">
          <form className="formulaire" onSubmit={handleSubmit}>
            <h2>Bonjour !</h2>
            <h2>Bienvenue</h2>
            <p className="subtitle">Connectez-vous à votre compte</p>

            <div className="form-group">
              <label htmlFor="login">Nom d'utilisateur</label>
              <input
                id="login"
                type="text"
                placeholder="Entrer votre identifiant"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Mot de passe</label>
              <input
                id="password"
                type="password"
                placeholder="Mot de passe"
                required
              />
            </div>

            <div className="forgot-password">
              <a href="#forgot">Mot de passe oublié ?</a>
            </div>

            <button type="submit">Se connecter</button>

            <div className="create-account">
              Vous n'avez pas de compte ? <a href="#signup">Créer un compte</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
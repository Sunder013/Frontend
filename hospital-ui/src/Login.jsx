import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import './Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  const user = localStorage.getItem('userinfo');

  if (user) {
    return <Navigate to="/" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedUsername = username.trim();
    if (!trimmedUsername) return;

    localStorage.setItem('userinfo', trimmedUsername);
    window.dispatchEvent(new Event('userinfo-changed'));
    navigate('/', { replace: true });
  }

  function handleClear() {
    setUsername('');
  }

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Log in</h1>

        <input
          className="login-input"
          type="text"
          name="username"
          placeholder="Enter username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          autoComplete="username"
          required
        />

        <div className="login-actions">
          <button className="auth-button" type="submit">
            Log in
          </button>

          <button
            className="auth-button clear-button"
            type="button"
            onClick={handleClear}
          >
            Clear
          </button>
        </div>
      </form>
    </main>
  );
}

export default Login;
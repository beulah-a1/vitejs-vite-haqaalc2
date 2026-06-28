import { useState } from 'react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const createSparkle = (e) => {
    const sparkle = document.createElement('div');

    sparkle.className = 'click-sparkle';
    sparkle.style.left = `${e.clientX}px`;
    sparkle.style.top = `${e.clientY}px`;

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 1200);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert('Please fill all fields 💜');
      return;
    }

    localStorage.setItem('user', JSON.stringify({ email }));

    alert('✨ Welcome to Pearl & Petal!');
    onLogin(true);
  };

  return (
    <div className="login-wrapper" onClick={createSparkle}>
      {/* 🌸 Floating petals background */}
      <div className="petals"></div>

      <div className="login-card">
        <h1>Pearl & Petal</h1>
        <p>Welcome back, beautiful ✨</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login ✨</button>
        </form>

        <p className="hint">New here? Start shopping with magic 💫</p>
      </div>
    </div>
  );
}

export default Login;

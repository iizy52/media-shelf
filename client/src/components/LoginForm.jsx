import { useState } from 'react';

export default function LoginForm({ onAuth, error, loading, onClearError }) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuth(isRegister ? 'register' : 'login', username, password);
  };

  const toggleMode = () => {
    setIsRegister(!isRegister);
    onClearError();
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>Media Shelf</h1>
        <p>{isRegister ? '新規アカウントを作成' : 'ログインしてください'}</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>ユーザー名</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="ユーザー名"
              required
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label>パスワード</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="パスワード"
              required
              autoComplete={isRegister ? 'new-password' : 'current-password'}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '処理中...' : isRegister ? '登録' : 'ログイン'}
          </button>
        </form>

        <div className="login-toggle">
          {isRegister ? 'アカウントをお持ちの方は' : 'アカウントをお持ちでない方は'}
          <button type="button" onClick={toggleMode}>
            {isRegister ? 'ログイン' : '新規登録'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Header({ username, onLogout }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <h1>Media Shelf</h1>
        <div className="header-user">
          <span>{username}</span>
          <button className="btn-logout" onClick={onLogout}>ログアウト</button>
        </div>
      </div>
    </header>
  );
}

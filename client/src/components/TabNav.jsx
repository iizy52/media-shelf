export default function TabNav({ activeTab, onTabChange }) {
  return (
    <nav className="tab-nav">
      <button
        className={`tab-btn${activeTab === 'books' ? ' active' : ''}`}
        onClick={() => onTabChange('books')}
      >
        本
      </button>
      <button
        className={`tab-btn${activeTab === 'movies' ? ' active' : ''}`}
        onClick={() => onTabChange('movies')}
      >
        映画
      </button>
    </nav>
  );
}

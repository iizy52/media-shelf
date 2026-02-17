const BOOK_SORTS = [
  { value: 'created_at', label: '追加日' },
  { value: 'title', label: 'タイトル' },
  { value: 'author', label: '著者' },
  { value: 'rating', label: '評価' },
];

const MOVIE_SORTS = [
  { value: 'created_at', label: '追加日' },
  { value: 'title', label: 'タイトル' },
  { value: 'director', label: '監督' },
  { value: 'year', label: '公開年' },
  { value: 'rating', label: '評価' },
];

export default function SortControls({ type, sortConfig, onSortChange }) {
  const options = type === 'books' ? BOOK_SORTS : MOVIE_SORTS;

  const handleFieldChange = (e) => {
    onSortChange({ ...sortConfig, field: e.target.value });
  };

  const handleOrderToggle = () => {
    onSortChange({ ...sortConfig, order: sortConfig.order === 'asc' ? 'desc' : 'asc' });
  };

  return (
    <div className="sort-controls">
      <span>並び替え:</span>
      <select value={sortConfig.field} onChange={handleFieldChange}>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <button type="button" className="btn btn-secondary" onClick={handleOrderToggle} style={{ padding: '4px 8px', fontSize: '0.8125rem' }}>
        {sortConfig.order === 'asc' ? '\u2191' : '\u2193'}
      </button>
    </div>
  );
}

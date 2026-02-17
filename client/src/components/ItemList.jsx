import ItemCard from './ItemCard.jsx';

export default function ItemList({ items, type, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="loading">読み込み中...</div>;
  }

  if (items.length === 0) {
    const label = type === 'books' ? '本' : '映画';
    return <div className="empty-state">まだ{label}が登録されていません</div>;
  }

  return (
    <div className="item-list">
      {items.map(item => (
        <ItemCard
          key={item.id}
          item={item}
          type={type}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

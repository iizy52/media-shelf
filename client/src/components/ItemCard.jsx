import StarRating from './StarRating.jsx';

export default function ItemCard({ item, type, onEdit, onDelete }) {
  const subtitle = type === 'books'
    ? item.author
    : [item.director, item.year].filter(Boolean).join(' / ');

  return (
    <div className="item-card">
      <div className="item-card-header">
        <div>
          <div className="item-card-title">{item.title}</div>
          {subtitle && <div className="item-card-subtitle">{subtitle}</div>}
        </div>
        <div className="item-card-actions">
          <button className="btn btn-edit" onClick={() => onEdit(item)}>編集</button>
          <button className="btn btn-danger" onClick={() => onDelete(item)}>削除</button>
        </div>
      </div>
      {item.rating && (
        <div className="item-card-rating">
          <StarRating value={item.rating} />
        </div>
      )}
      {item.review && (
        <div className="item-card-review">{item.review}</div>
      )}
    </div>
  );
}

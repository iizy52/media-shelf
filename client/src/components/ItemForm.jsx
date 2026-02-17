import { useState, useEffect } from 'react';
import StarRating from './StarRating.jsx';

export default function ItemForm({ type, item, onSave, onClose }) {
  const isEdit = !!item?.id;
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [year, setYear] = useState('');
  const [rating, setRating] = useState(null);
  const [review, setReview] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (item) {
      setTitle(item.title || '');
      setSubtitle(type === 'books' ? (item.author || '') : (item.director || ''));
      setYear(item.year ? String(item.year) : '');
      setRating(item.rating || null);
      setReview(item.review || '');
    }
  }, [item, type]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('タイトルは必須です');
      return;
    }

    const data = { title: title.trim(), review: review.trim(), rating };
    if (type === 'books') {
      data.author = subtitle.trim();
    } else {
      data.director = subtitle.trim();
      data.year = year ? parseInt(year, 10) : null;
    }

    setSaving(true);
    try {
      await onSave(data);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const subtitleLabel = type === 'books' ? '著者' : '監督';
  const typeLabel = type === 'books' ? '本' : '映画';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h2>{isEdit ? `${typeLabel}を編集` : `${typeLabel}を追加`}</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>タイトル *</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="タイトルを入力"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label>{subtitleLabel}</label>
            <input
              type="text"
              value={subtitle}
              onChange={e => setSubtitle(e.target.value)}
              placeholder={`${subtitleLabel}を入力`}
            />
          </div>

          {type === 'movies' && (
            <div className="form-group">
              <label>公開年</label>
              <input
                type="number"
                value={year}
                onChange={e => setYear(e.target.value)}
                placeholder="例: 2024"
                min="1888"
                max="2100"
              />
            </div>
          )}

          <div className="form-group">
            <label>評価</label>
            <StarRating value={rating || 0} onChange={setRating} />
          </div>

          <div className="form-group">
            <label>レビュー・メモ</label>
            <textarea
              value={review}
              onChange={e => setReview(e.target.value)}
              placeholder="感想やメモを入力"
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>キャンセル</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? '保存中...' : '保存'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

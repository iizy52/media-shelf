import { Router } from 'express';
import { all, get, run, persist, lastInsertId } from '../db/database.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

const ALLOWED_SORT = ['title', 'author', 'rating', 'created_at', 'updated_at'];
const ALLOWED_ORDER = ['asc', 'desc'];

router.get('/', (req, res) => {
  const sort = ALLOWED_SORT.includes(req.query.sort) ? req.query.sort : 'created_at';
  const order = ALLOWED_ORDER.includes(req.query.order) ? req.query.order : 'desc';

  const data = all(
    `SELECT id, title, author, rating, review, created_at, updated_at FROM books WHERE user_id = ? ORDER BY ${sort} ${order}`,
    [req.userId]
  );
  res.json({ data });
});

router.post('/', (req, res) => {
  const { title, author, rating, review } = req.body;
  if (!title || !title.trim()) {
    res.status(400).json({ error: 'タイトルは必須です' });
    return;
  }
  if (rating !== undefined && rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(rating))) {
    res.status(400).json({ error: '評価は1〜5の整数で指定してください' });
    return;
  }

  run(
    'INSERT INTO books (user_id, title, author, rating, review) VALUES (?, ?, ?, ?, ?)',
    [req.userId, title.trim(), (author || '').trim(), rating || null, (review || '').trim()]
  );
  const id = lastInsertId();
  persist();

  const book = get('SELECT id, title, author, rating, review, created_at, updated_at FROM books WHERE id = ?', [id]);
  res.status(201).json({ data: book });
});

router.put('/:id', (req, res) => {
  const existing = get('SELECT id FROM books WHERE id = ? AND user_id = ?', [Number(req.params.id), req.userId]);
  if (!existing) {
    res.status(404).json({ error: '本が見つかりません' });
    return;
  }

  const { title, author, rating, review } = req.body;
  if (title !== undefined && !title.trim()) {
    res.status(400).json({ error: 'タイトルは必須です' });
    return;
  }
  if (rating !== undefined && rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(rating))) {
    res.status(400).json({ error: '評価は1〜5の整数で指定してください' });
    return;
  }

  const fields = [];
  const params = [];
  if (title !== undefined) { fields.push('title = ?'); params.push(title.trim()); }
  if (author !== undefined) { fields.push('author = ?'); params.push(author.trim()); }
  if (rating !== undefined) { fields.push('rating = ?'); params.push(rating); }
  if (review !== undefined) { fields.push('review = ?'); params.push(review.trim()); }
  fields.push("updated_at = datetime('now')");
  params.push(Number(req.params.id), req.userId);

  run(`UPDATE books SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`, params);
  persist();

  const book = get('SELECT id, title, author, rating, review, created_at, updated_at FROM books WHERE id = ?', [Number(req.params.id)]);
  res.json({ data: book });
});

router.delete('/:id', (req, res) => {
  const existing = get('SELECT id FROM books WHERE id = ? AND user_id = ?', [Number(req.params.id), req.userId]);
  if (!existing) {
    res.status(404).json({ error: '本が見つかりません' });
    return;
  }

  run('DELETE FROM books WHERE id = ? AND user_id = ?', [Number(req.params.id), req.userId]);
  persist();
  res.json({ data: { success: true } });
});

export default router;

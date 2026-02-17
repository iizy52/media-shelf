import { Router } from 'express';
import { all, get, run, persist, lastInsertId } from '../db/database.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

const ALLOWED_SORT = ['title', 'director', 'year', 'rating', 'created_at', 'updated_at'];
const ALLOWED_ORDER = ['asc', 'desc'];

router.get('/', (req, res) => {
  const sort = ALLOWED_SORT.includes(req.query.sort) ? req.query.sort : 'created_at';
  const order = ALLOWED_ORDER.includes(req.query.order) ? req.query.order : 'desc';

  const data = all(
    `SELECT id, title, director, year, rating, review, created_at, updated_at FROM movies WHERE user_id = ? ORDER BY ${sort} ${order}`,
    [req.userId]
  );
  res.json({ data });
});

router.post('/', (req, res) => {
  const { title, director, year, rating, review } = req.body;
  if (!title || !title.trim()) {
    res.status(400).json({ error: 'タイトルは必須です' });
    return;
  }
  if (rating !== undefined && rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(rating))) {
    res.status(400).json({ error: '評価は1〜5の整数で指定してください' });
    return;
  }
  if (year !== undefined && year !== null && (year < 1888 || year > 2100 || !Number.isInteger(year))) {
    res.status(400).json({ error: '公開年は1888〜2100の範囲で指定してください' });
    return;
  }

  run(
    'INSERT INTO movies (user_id, title, director, year, rating, review) VALUES (?, ?, ?, ?, ?, ?)',
    [req.userId, title.trim(), (director || '').trim(), year || null, rating || null, (review || '').trim()]
  );
  const id = lastInsertId();
  persist();

  const movie = get('SELECT id, title, director, year, rating, review, created_at, updated_at FROM movies WHERE id = ?', [id]);
  res.status(201).json({ data: movie });
});

router.put('/:id', (req, res) => {
  const existing = get('SELECT id FROM movies WHERE id = ? AND user_id = ?', [Number(req.params.id), req.userId]);
  if (!existing) {
    res.status(404).json({ error: '映画が見つかりません' });
    return;
  }

  const { title, director, year, rating, review } = req.body;
  if (title !== undefined && !title.trim()) {
    res.status(400).json({ error: 'タイトルは必須です' });
    return;
  }
  if (rating !== undefined && rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(rating))) {
    res.status(400).json({ error: '評価は1〜5の整数で指定してください' });
    return;
  }
  if (year !== undefined && year !== null && (year < 1888 || year > 2100 || !Number.isInteger(year))) {
    res.status(400).json({ error: '公開年は1888〜2100の範囲で指定してください' });
    return;
  }

  const fields = [];
  const params = [];
  if (title !== undefined) { fields.push('title = ?'); params.push(title.trim()); }
  if (director !== undefined) { fields.push('director = ?'); params.push(director.trim()); }
  if (year !== undefined) { fields.push('year = ?'); params.push(year); }
  if (rating !== undefined) { fields.push('rating = ?'); params.push(rating); }
  if (review !== undefined) { fields.push('review = ?'); params.push(review.trim()); }
  fields.push("updated_at = datetime('now')");
  params.push(Number(req.params.id), req.userId);

  run(`UPDATE movies SET ${fields.join(', ')} WHERE id = ? AND user_id = ?`, params);
  persist();

  const movie = get('SELECT id, title, director, year, rating, review, created_at, updated_at FROM movies WHERE id = ?', [Number(req.params.id)]);
  res.json({ data: movie });
});

router.delete('/:id', (req, res) => {
  const existing = get('SELECT id FROM movies WHERE id = ? AND user_id = ?', [Number(req.params.id), req.userId]);
  if (!existing) {
    res.status(404).json({ error: '映画が見つかりません' });
    return;
  }

  run('DELETE FROM movies WHERE id = ? AND user_id = ?', [Number(req.params.id), req.userId]);
  persist();
  res.json({ data: { success: true } });
});

export default router;

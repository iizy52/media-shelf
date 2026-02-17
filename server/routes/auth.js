import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { get, run, persist, lastInsertId } from '../db/database.js';

const router = Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: 'ユーザー名とパスワードは必須です' });
    return;
  }
  if (username.length < 2) {
    res.status(400).json({ error: 'ユーザー名は2文字以上にしてください' });
    return;
  }
  if (password.length < 6) {
    res.status(400).json({ error: 'パスワードは6文字以上にしてください' });
    return;
  }

  const existing = get('SELECT id FROM users WHERE username = ?', [username]);
  if (existing) {
    res.status(409).json({ error: 'このユーザー名は既に使われています' });
    return;
  }

  const hash = await bcrypt.hash(password, 10);
  run('INSERT INTO users (username, password_hash) VALUES (?, ?)', [username, hash]);
  const userId = lastInsertId();
  persist();
  const token = jwt.sign({ userId, username }, process.env.JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({ data: { token, username } });
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: 'ユーザー名とパスワードは必須です' });
    return;
  }

  const user = get('SELECT id, password_hash FROM users WHERE username = ?', [username]);
  if (!user) {
    res.status(401).json({ error: 'ユーザー名またはパスワードが正しくありません' });
    return;
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    res.status(401).json({ error: 'ユーザー名またはパスワードが正しくありません' });
    return;
  }

  const token = jwt.sign({ userId: user.id, username }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ data: { token, username } });
});

export default router;

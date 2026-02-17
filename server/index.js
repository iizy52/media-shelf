import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { initDB } from './db/database.js';
import authRoutes from './routes/auth.js';
import booksRoutes from './routes/books.js';
import moviesRoutes from './routes/movies.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/movies', moviesRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});

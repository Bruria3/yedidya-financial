import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import chatRouter from './routes/chat.js';
import contactRouter from './routes/contact.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;
const clientDist = path.join(__dirname, '../../client/dist');
const serveClient = process.env.NODE_ENV === 'production' || fs.existsSync(clientDist);

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'yedidya-financial',
    emailConfigured: Boolean(process.env.RESEND_API_KEY),
  });
});

app.use('/api/chat', chatRouter);
app.use('/api/contact', contactRouter);

if (serveClient) {
  app.use(express.static(clientDist));
  app.get(/^(?!\/api).*/, (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

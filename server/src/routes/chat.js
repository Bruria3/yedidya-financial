import { Router } from 'express';
import { findChatAnswer } from '../data/chatKnowledge.js';

const router = Router();

router.post('/', (req, res) => {
  const { message } = req.body ?? {};
  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'message is required' });
  }

  const answer = findChatAnswer(message);
  res.json({ answer });
});

router.get('/suggestions', (_req, res) => {
  res.json({
    suggestions: [
      'איך מתחילים?',
      'מה זה ריבית דריבית?',
      'כמה לחסוך בחודש?',
      'מה מתאים לאברך בכולל?',
      'לדבר עם ידידיה',
    ],
  });
});

export default router;

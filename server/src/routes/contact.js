import { Router } from 'express';
import { sendContactEmail, isEmailConfigured } from '../services/email.js';
import { saveInquiry } from '../services/inquiryStore.js';

const router = Router();

router.post('/', async (req, res) => {
  const { name, phone, message } = req.body ?? {};

  if (!name?.trim() || !phone?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'name, phone, and message are required' });
  }

  const inquiry = {
    id: Date.now().toString(36),
    name: name.trim(),
    phone: phone.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  try {
    await saveInquiry(inquiry);
    console.log('[contact] saved', inquiry.id, inquiry.name, inquiry.phone);

    let emailResult = { sent: false };
    try {
      emailResult = await sendContactEmail(inquiry);
      if (emailResult.sent) {
        console.log('[contact] email sent', emailResult.id || '');
      } else {
        console.warn('[contact] email not sent:', emailResult.reason);
      }
    } catch (err) {
      console.error('[contact] email failed:', err.message);
      emailResult = { sent: false, reason: err.message };
    }

    if (emailResult.sent) {
      return res.json({
        ok: true,
        emailSent: true,
        message: 'ההודעה נשלחה בהצלחה.',
      });
    }

    if (!isEmailConfigured()) {
      return res.json({
        ok: true,
        emailSent: false,
        message:
          'ההודעה נשמרה במערכת. שליחת מייל אוטומטית טרם הוגדרה בשרת — אנא התקשרו ל-058-325-7779.',
        saved: true,
      });
    }

    return res.status(502).json({
      error: 'שמירת ההודעה הצליחה, אך שליחת המייל נכשלה. נסו שוב או התקשרו: 058-325-7779.',
      saved: true,
    });
  } catch (err) {
    console.error('[contact] error:', err);
    return res.status(500).json({ error: 'שגיאה בשליחה. נסו שוב או התקשרו: 058-325-7779.' });
  }
});

export default router;

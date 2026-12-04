import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  packageName: string;
  estimatedBudget: string;
  message: string;
  createdAt: string;
}

const inquiries: InquiryRecord[] = [];

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  app.post('/api/inquiries', (req: Request, res: Response) => {
    const body = req.body as Partial<InquiryRecord> | undefined;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const packageName = typeof body?.packageName === 'string' ? body.packageName.trim() : 'Custom Website';
    const estimatedBudget = typeof body?.estimatedBudget === 'string' ? body.estimatedBudget.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (name.length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
      return;
    }

    if (message.length < 10) {
      res.status(400).json({ error: 'Please share a brief description of your website project.' });
      return;
    }

    const record: InquiryRecord = {
      id: `RTA-${Date.now().toString(36).toUpperCase()}`,
      name,
      email,
      phone,
      packageName,
      estimatedBudget,
      message,
      createdAt: new Date().toISOString(),
    };

    inquiries.push(record);
    res.status(201).json({
      success: true,
      referenceId: record.id,
      receivedAt: record.createdAt,
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.use((_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Royal Tech Arena server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

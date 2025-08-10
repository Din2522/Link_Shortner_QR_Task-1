const express = require('express');
const router = express.Router();
const Url = require('./models');
const { nanoid } = require('nanoid');
const QRCode = require('qrcode');

router.post('/shorten', async (req, res) => {
  const { originalUrl, custom } = req.body;
  let shortId = custom || nanoid(7);

  // Check if custom shortId already exists
  const exists = await Url.findOne({ shortId });
  if (exists) return res.status(400).json({ error: 'Custom URL taken' });

  const doc = new Url({ originalUrl, shortId });
  await doc.save();

  res.json({ shortUrl: `http://localhost:5000/${shortId}` });
});

router.get('/:shortId', async (req, res) => {
  const { shortId } = req.params;
  const doc = await Url.findOne({ shortId });
  if (!doc) return res.status(404).send('Not found');

  doc.clicks++;
  await doc.save();
  res.redirect(doc.originalUrl);
});

router.get('/api/analytics/:shortId', async (req, res) => {
  const { shortId } = req.params;
  const doc = await Url.findOne({ shortId });
  if (!doc) return res.status(404).json({ error: 'Not found' });

  res.json({ clicks: doc.clicks, createdAt: doc.createdAt });
});

router.get('/api/qr/:shortId', async (req, res) => {
  const url = `http://localhost:5000/${req.params.shortId}`;
  try {
    const qr = await QRCode.toDataURL(url);
    res.json({ qr });
  } catch (e) {
    res.status(500).send('Error generating QR code');
  }
});

module.exports = router;

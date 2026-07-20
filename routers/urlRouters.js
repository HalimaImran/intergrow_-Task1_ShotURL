const express = require('express');
const router = express.Router();
const { nanoid } = require('nanoid');
const geoip = require('geoip-lite');
const Url = require('../models/Url');
const Click = require('../models/Click');

// 1. URL Shorten karne ka endpoint
router.post('/shorten', async (req, res) => {
    const { originalUrl } = req.body;
    if (!originalUrl) return res.status(400).json({ error: 'URL required hai' });

    const shortCode = nanoid(7);

    const newUrl = new Url({ originalUrl, shortCode });
    await newUrl.save();

    res.json({ shortUrl: `http://localhost:5000/${shortCode}` });
});

// 2. Redirect + Analytics track karna
router.get('/:shortCode', async (req, res) => {
    const { shortCode } = req.params;
    const urlEntry = await Url.findOne({ shortCode });

    if (!urlEntry) return res.status(404).json({ error: 'URL nahi mila' });

    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const geo = geoip.lookup(ip);
    const deviceType = req.useragent.isMobile ? 'Mobile' : req.useragent.isDesktop ? 'Desktop' : 'Other';

    const click = new Click({
        shortCode,
        ip,
        location: geo ? `${geo.city}, ${geo.country}` : 'Unknown',
        deviceType
    });
    await click.save();

    res.redirect(urlEntry.originalUrl);
});

// 3. Analytics dekhne ka endpoint
router.get('/analytics/:shortCode', async (req, res) => {
    const clicks = await Click.find({ shortCode: req.params.shortCode });
    res.json({
        totalClicks: clicks.length,
        details: clicks
    });
});

module.exports = router;
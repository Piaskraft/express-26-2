'use strict';
require('dotenv').config(); 
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const adminRouter = require('./routes/admin'); // ⬅️ import routera

const app = express();
const PORT = process.env.PORT || 8000;

app.disable('x-powered-by');
app.use(helmet());  
/* 1) Statyki */
app.use(express.static(path.join(__dirname, 'public')));

/* 2) Helper res.show() */
app.use((req, res, next) => {
  res.show = (fileName) => res.sendFile(path.join(__dirname, 'views', fileName));
  next();
});

/* 3) Logger */
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

/* 4) Strażnik /admin – tylko z ?key=sekret */
const ADMIN_KEY = process.env.ADMIN_KEY || 'sekret';

app.use('/admin', (req, res, next) => {
  if (req.query.key !== ADMIN_KEY) {
    return res.status(403).send('Go away! No access.');
  }
  next();
});


/* 5) Podpinamy router /admin */
app.use('/admin', adminRouter);

/* 6) API */
app.get('/api/ping', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

/* 7) Zwykłe strony */
app.get('/',        (_req, res) => res.show('index.html'));
app.get('/about',   (_req, res) => res.show('about.html'));
app.get('/contact', (_req, res) => res.show('contact.html'));
app.get('/info',    (_req, res) => res.show('info.html'));
app.get('/history', (_req, res) => res.show('history.html'));
app.get('/faq',     (_req, res) => res.show('faq.html'));
app.get('/boom', (_req, _res) => {
  throw new Error('Kaboom!');
});


app.use((err, req, res, next) => {
  console.error('[ERROR]', err.stack);
  res.status(500).send('Coś poszło nie tak 😵');
});



/* 8) 404 – na końcu */
app.use((req, res) => {
  res.status(404);
  res.show('404.html');
});

/* 9) Start */
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});

'use strict';

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

// Must be registered before any route imports that read process.env
require('express-async-errors');

const env = require('./config/env');
const { apiLimiter } = require('./middleware/rateLimiter');
const routes = require('./routes/index');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const path = require('path');

const app = express();

// Enable trust proxy for express-rate-limit behind reverse proxies
app.set('trust proxy', 1);

// ─── Security ────────────────────────────────────────────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);

app.use(
  cors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ─── Logging ─────────────────────────────────────────────────────────────────
if (env.NODE_ENV() !== 'test') {
  app.use(morgan('dev'));
}

// ─── Body Parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// ─── Static files for Client SPA and Uploads ──────────────────────────────────
const clientDistPath = path.resolve(__dirname, '../../client/dist');
const uploadPath = path.resolve(__dirname, '../uploads');
app.use(express.static(clientDistPath));
app.use('/uploads', express.static(uploadPath));

// ─── Rate Limiting ────────────────────────────────────────────────────────────
app.use('/api', apiLimiter);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/v1', routes);

// ─── SPA Fallback ─────────────────────────────────────────────────────────────
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return notFound(req, res, next);
  }
  res.sendFile(path.join(clientDistPath, 'index.html'), (err) => {
    if (err) {
      notFound(req, res, next);
    }
  });
});

// ─── Error Handling ───────────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;

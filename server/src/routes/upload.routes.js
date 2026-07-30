'use strict';

const { Router } = require('express');
const upload = require('../middleware/upload');
const { authenticate } = require('../middleware/authenticate');
const { sendSuccess } = require('../utils/apiResponse');

const router = Router();

router.post('/single', authenticate, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  return sendSuccess(res, { url: fileUrl }, 201);
});

router.post('/multiple', authenticate, upload.array('files', 5), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: 'No files uploaded' });
  }
  const urls = req.files.map((file) => `/uploads/${file.filename}`);
  return sendSuccess(res, { urls }, 201);
});

module.exports = router;

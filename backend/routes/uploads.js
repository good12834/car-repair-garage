const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const { vehicleImagesDir } = require('../middleware/upload');

// Serve vehicle images
router.get('/vehicles/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(vehicleImagesDir, filename);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        error: 'Image not found'
      });
    }

    // Get file stats
    const stats = fs.statSync(filePath);
    const fileSize = stats.size;

    // Set appropriate headers
    const ext = path.extname(filename).toLowerCase();
    let contentType = 'application/octet-stream';

    switch (ext) {
      case '.jpg':
      case '.jpeg':
        contentType = 'image/jpeg';
        break;
      case '.png':
        contentType = 'image/png';
        break;
      case '.gif':
        contentType = 'image/gif';
        break;
      case '.webp':
        contentType = 'image/webp';
        break;
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', fileSize);
    res.setHeader('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year

    // Stream the file
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);

    fileStream.on('error', (err) => {
      console.error('File stream error:', err);
      if (!res.headersSent) {
        res.status(500).json({
          success: false,
          error: 'Error serving file'
        });
      }
    });

  } catch (error) {
    console.error('Serve image error:', error);
    res.status(500).json({
      success: false,
      error: 'Error serving image'
    });
  }
});

// Get image info
router.get('/vehicles/:filename/info', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(vehicleImagesDir, filename);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        error: 'Image not found'
      });
    }

    // Get file stats
    const stats = fs.statSync(filePath);

    res.json({
      success: true,
      data: {
        filename,
        size: stats.size,
        created: stats.birthtime,
        modified: stats.mtime,
        url: `/api/uploads/vehicles/${filename}`
      }
    });

  } catch (error) {
    console.error('Get image info error:', error);
    res.status(500).json({
      success: false,
      error: 'Error getting image info'
    });
  }
});

module.exports = router;
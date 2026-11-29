const cloudinary = require('../config/cloudinary');
const fs = require('fs');

const imageService = {
  // Upload multiple files either to Cloudinary or serve via local URL
  async uploadImages(files, req) {
    if (!files || files.length === 0) return [];

    const isCloudinaryConfigured =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET &&
      process.env.CLOUDINARY_CLOUD_NAME !== 'demo_cloud';

    const uploadedUrls = [];

    for (const file of files) {
      if (isCloudinaryConfigured) {
        try {
          const result = await cloudinary.uploader.upload(file.path, {
            folder: 'marketconnect/listings',
            transformation: [{ width: 1200, height: 900, crop: 'limit', quality: 'auto' }],
          });
          uploadedUrls.push(result.secure_url);

          // Clean up local disk temp file after upload
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
        } catch (err) {
          console.warn('Cloudinary upload fallback to local static URL:', err.message);
          const localUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
          uploadedUrls.push(localUrl);
        }
      } else {
        // Local static URL
        const localUrl = `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;
        uploadedUrls.push(localUrl);
      }
    }

    return uploadedUrls;
  },

  // Delete image from Cloudinary if public_id matches
  async deleteImage(imageUrl) {
    if (!imageUrl) return;
    try {
      if (imageUrl.includes('cloudinary.com')) {
        const parts = imageUrl.split('/');
        const fileNameWithExt = parts[parts.length - 1];
        const publicId = 'marketconnect/listings/' + fileNameWithExt.split('.')[0];
        await cloudinary.uploader.destroy(publicId);
      }
    } catch (err) {
      console.warn('Failed to delete image from Cloudinary:', err.message);
    }
  },
};

module.exports = imageService;

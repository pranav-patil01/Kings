import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

/**
 * Upload a base64 or URL image to Cloudinary under kings-spark/menu/.
 * Returns { url, publicId }
 */
export async function uploadMenuImage(imageData, publicId) {
  if (!process.env.CLOUDINARY_CLOUD_NAME) {
    throw new Error('Cloudinary is not configured. Add CLOUDINARY_* vars to .env.local')
  }
  const opts = {
    folder: 'kings-spark/menu',
    transformation: [
      { width: 600, height: 600, crop: 'fill', gravity: 'auto' },
      { quality: 'auto:good', fetch_format: 'auto' },
    ],
  }
  if (publicId) opts.public_id = publicId
  const result = await cloudinary.uploader.upload(imageData, opts)
  return { url: result.secure_url, publicId: result.public_id }
}

/**
 * Delete an image from Cloudinary by public_id.
 */
export async function deleteMenuImage(publicId) {
  if (!publicId || !process.env.CLOUDINARY_CLOUD_NAME) return
  await cloudinary.uploader.destroy(publicId)
}

export default cloudinary

import mongoose from 'mongoose'

const MenuItemSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  price:       { type: Number, required: true, min: 0 },
  description: { type: String, default: '' },
  category:    { type: String, required: true },
  image:       { type: String, default: '' },        // Cloudinary URL
  imagePublicId: { type: String, default: '' },      // Cloudinary public_id for deletion
  available:   { type: Boolean, default: true },
  popular:     { type: Boolean, default: false },
  isBar:       { type: Boolean, default: false },
  sortOrder:   { type: Number, default: 0 },
}, { timestamps: true })

export default mongoose.models.MenuItem || mongoose.model('MenuItem', MenuItemSchema)

import mongoose from 'mongoose'

const TableSchema = new mongoose.Schema({
  number:         { type: Number, required: true, unique: true },
  status:         { type: String, enum: ['available', 'occupied'], default: 'available' },
  currentOrderId: { type: String, default: null },
  capacity:       { type: Number, default: 4 },
}, { timestamps: true })

export default mongoose.models.Table || mongoose.model('Table', TableSchema)

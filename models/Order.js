import mongoose from 'mongoose'

const OrderItemSchema = new mongoose.Schema({
  menuItemId:    { type: String },
  name:          { type: String, required: true },
  price:         { type: Number, required: true },
  effectivePrice:{ type: Number, required: true },
  qty:           { type: Number, required: true, min: 1 },
  selectedSize:  { type: String, default: '' },
  isBar:         { type: Boolean, default: false },
}, { _id: false })

const OrderSchema = new mongoose.Schema({
  orderId:     { type: String, unique: true },   // e.g. ORD-1234
  tableId:     { type: Number, required: true },
  tableNumber: { type: Number, required: true },
  items:       { type: [OrderItemSchema], required: true },
  total:       { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'preparing', 'ready', 'served', 'cancelled'],
    default: 'pending',
  },
  notes: { type: String, default: '' },
}, { timestamps: true })

// Auto-generate short order ID before save
OrderSchema.pre('save', function (next) {
  if (!this.orderId) {
    const rand = Math.floor(1000 + Math.random() * 9000)
    this.orderId = `ORD-${rand}`
  }
  next()
})

export default mongoose.models.Order || mongoose.model('Order', OrderSchema)

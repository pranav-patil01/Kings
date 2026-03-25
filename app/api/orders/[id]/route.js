import dbConnect from '@/lib/mongodb'
import Order from '@/models/Order'
import Table from '@/models/Table'

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const order = await Order.findById(params.id)
    if (!order) return Response.json({ success: false, error: 'Not found' }, { status: 404 })
    return Response.json({ success: true, data: order })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    await dbConnect()
    const { status } = await request.json()

    const order = await Order.findByIdAndUpdate(
      params.id,
      { status },
      { new: true, runValidators: true }
    )
    if (!order) return Response.json({ success: false, error: 'Not found' }, { status: 404 })

    // When served → free the table
    if (status === 'served') {
      await Table.findOneAndUpdate(
        { number: order.tableNumber },
        { status: 'available', currentOrderId: null }
      )
    }

    return Response.json({ success: true, data: order })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

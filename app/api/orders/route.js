import dbConnect from '@/lib/mongodb'
import Order from '@/models/Order'
import Table from '@/models/Table'

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const tableId = searchParams.get('tableId')

    const query = {}
    if (status && status !== 'all') query.status = status
    if (tableId) query.tableId = Number(tableId)

    const orders = await Order.find(query).sort({ createdAt: -1 }).limit(200)
    return Response.json({ success: true, data: orders })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const { tableId, tableNumber, items, total, notes } = body

    if (!tableId || !items?.length || !total) {
      return Response.json({ success: false, error: 'Missing required fields' }, { status: 400 })
    }

    const order = await Order.create({ tableId, tableNumber, items, total, notes, status: 'pending' })

    // Mark table as occupied
    await Table.findOneAndUpdate(
      { number: tableNumber },
      { status: 'occupied', currentOrderId: order.orderId },
      { upsert: true }
    )

    return Response.json({ success: true, data: order }, { status: 201 })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

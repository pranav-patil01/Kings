import dbConnect from '@/lib/mongodb'
import Table from '@/models/Table'

export async function GET() {
  try {
    await dbConnect()
    const tables = await Table.find().sort({ number: 1 })
    // If no tables exist yet, return defaults
    if (tables.length === 0) {
      const defaults = Array.from({ length: 12 }, (_, i) => ({
        number: i + 1, status: 'available', currentOrderId: null, capacity: 4,
      }))
      await Table.insertMany(defaults)
      return Response.json({ success: true, data: defaults })
    }
    return Response.json({ success: true, data: tables })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const table = await Table.create(body)
    return Response.json({ success: true, data: table }, { status: 201 })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

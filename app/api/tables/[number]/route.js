import dbConnect from '@/lib/mongodb'
import Table from '@/models/Table'

export async function PUT(request, { params }) {
  try {
    await dbConnect()
    const body = await request.json()
    const table = await Table.findOneAndUpdate(
      { number: Number(params.number) },
      body,
      { new: true, upsert: true }
    )
    return Response.json({ success: true, data: table })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

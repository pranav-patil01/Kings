import dbConnect from '@/lib/mongodb'
import MenuItem from '@/models/MenuItem'
import Table from '@/models/Table'
import { SEED_MENU } from '@/lib/seedData'

export async function POST() {
  try {
    await dbConnect()

    // Seed menu only if empty
    const menuCount = await MenuItem.countDocuments()
    let menuSeeded = 0
    if (menuCount === 0) {
      await MenuItem.insertMany(SEED_MENU)
      menuSeeded = SEED_MENU.length
    }

    // Seed tables only if empty
    const tableCount = await Table.countDocuments()
    let tablesSeeded = 0
    if (tableCount === 0) {
      const defaults = Array.from({ length: 12 }, (_, i) => ({
        number: i + 1, status: 'available', currentOrderId: null, capacity: 4,
      }))
      await Table.insertMany(defaults)
      tablesSeeded = 12
    }

    return Response.json({
      success: true,
      message: `Seeded ${menuSeeded} menu items and ${tablesSeeded} tables.`,
    })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

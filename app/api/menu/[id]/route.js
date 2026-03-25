import dbConnect from '@/lib/mongodb'
import MenuItem from '@/models/MenuItem'
import { uploadMenuImage, deleteMenuImage } from '@/lib/cloudinary'

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const item = await MenuItem.findById(params.id)
    if (!item) return Response.json({ success: false, error: 'Not found' }, { status: 404 })
    return Response.json({ success: true, data: item })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function PUT(request, { params }) {
  try {
    await dbConnect()
    const body = await request.json()
    const { name, price, description, category, image, available, popular, isBar } = body

    const existing = await MenuItem.findById(params.id)
    if (!existing) return Response.json({ success: false, error: 'Not found' }, { status: 404 })

    let imageUrl = existing.image
    let imagePublicId = existing.imagePublicId

    // New base64 image → upload to Cloudinary, delete old one
    if (image && image.startsWith('data:')) {
      if (existing.imagePublicId) await deleteMenuImage(existing.imagePublicId)
      const uploaded = await uploadMenuImage(image)
      imageUrl = uploaded.url
      imagePublicId = uploaded.publicId
    } else if (image && image !== existing.image) {
      // New external URL
      if (existing.imagePublicId) await deleteMenuImage(existing.imagePublicId)
      imageUrl = image
      imagePublicId = ''
    }

    const updated = await MenuItem.findByIdAndUpdate(
      params.id,
      { name, price: Number(price), description, category, image: imageUrl, imagePublicId, available, popular, isBar },
      { new: true, runValidators: true }
    )

    return Response.json({ success: true, data: updated })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    await dbConnect()
    const item = await MenuItem.findById(params.id)
    if (!item) return Response.json({ success: false, error: 'Not found' }, { status: 404 })

    if (item.imagePublicId) await deleteMenuImage(item.imagePublicId)
    await MenuItem.findByIdAndDelete(params.id)

    return Response.json({ success: true, message: 'Deleted' })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

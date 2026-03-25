import dbConnect from '@/lib/mongodb'
import MenuItem from '@/models/MenuItem'
import { uploadMenuImage } from '@/lib/cloudinary'

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const isBar = searchParams.get('isBar')
    const category = searchParams.get('category')

    const query = {}
    if (isBar === 'true') query.isBar = true
    else if (isBar === 'false') query.isBar = false
    if (category && category !== 'all') query.category = category

    const items = await MenuItem.find(query).sort({ sortOrder: 1, createdAt: 1 })
    return Response.json({ success: true, data: items })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const { name, price, description, category, image, available, popular, isBar } = body

    let imageUrl = ''
    let imagePublicId = ''

    // If image is base64, upload to Cloudinary
    if (image && image.startsWith('data:')) {
      const uploaded = await uploadMenuImage(image)
      imageUrl = uploaded.url
      imagePublicId = uploaded.publicId
    } else if (image) {
      imageUrl = image  // external URL, use as-is
    }

    const item = await MenuItem.create({
      name, price: Number(price), description, category,
      image: imageUrl, imagePublicId,
      available: available !== false,
      popular: popular === true,
      isBar: isBar === true,
    })

    return Response.json({ success: true, data: item }, { status: 201 })
  } catch (err) {
    return Response.json({ success: false, error: err.message }, { status: 500 })
  }
}

import { adminStorage } from '../../../lib/firebase-admin'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const { imageBase64, filename } = req.body
  if(!imageBase64 || !filename) return res.status(400).json({error:'missing'})

  // imageBase64 expected like: data:<mime>;base64,<data>
  const matches = imageBase64.match(/^data:(.+);base64,(.+)$/)
  if(!matches) return res.status(400).json({error:'invalid image data'})
  const mime = matches[1]
  const data = matches[2]
  const buffer = Buffer.from(data, 'base64')

  try{
    const destFileName = `products/${Date.now()}_${filename.replace(/[^a-zA-Z0-9._-]/g,'')}`
    const file = adminStorage.file(destFileName)
    await file.save(buffer, {contentType: mime})
    // make public (optional) — requires proper bucket permissions
    try{ await file.makePublic() }catch(e){ console.warn('makePublic failed', e) }
    const publicUrl = `https://storage.googleapis.com/${process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET}/${file.name}`
    return res.status(200).json({url: publicUrl})
  }catch(err){
    console.error('upload-image error', err)
    return res.status(500).json({error:'upload failed'})
  }
}

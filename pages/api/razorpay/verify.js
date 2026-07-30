import crypto from 'crypto'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body
  if(!process.env.RAZORPAY_KEY_SECRET) return res.status(500).json({error:'server not configured'})

  const body = razorpay_order_id + '|' + razorpay_payment_id
  const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex')
  if(expectedSignature === razorpay_signature){
    // signature valid
    return res.status(200).json({ok:true})
  }
  return res.status(400).json({ok:false, msg:'invalid signature'})
}

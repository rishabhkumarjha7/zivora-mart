import crypto from 'crypto'
import { adminDb } from '../../../lib/firebase-admin'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body
  if(!process.env.RAZORPAY_KEY_SECRET) return res.status(500).json({error:'server not configured'})

  const body = razorpay_order_id + '|' + razorpay_payment_id
  const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex')
  if(expectedSignature === razorpay_signature){
    // signature valid — update order doc
    try{
      await adminDb.collection('orders').doc(razorpay_order_id).update({
        status:'paid',
        paymentId: razorpay_payment_id,
        paidAt: adminDb.FieldValue ? adminDb.FieldValue.serverTimestamp() : new Date()
      })
    } catch(err){
      // fallback to basic update if FieldValue not available
      try{
        await adminDb.collection('orders').doc(razorpay_order_id).update({
          status:'paid',
          paymentId: razorpay_payment_id,
          paidAt: new Date()
        })
      } catch(e){
        console.error('Failed to update order in Firestore', e)
      }
    }

    return res.status(200).json({ok:true})
  }
  return res.status(400).json({ok:false, msg:'invalid signature'})
}

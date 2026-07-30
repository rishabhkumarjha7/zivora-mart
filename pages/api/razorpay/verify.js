import crypto from 'crypto'
import { adminDb, adminAuth } from '../../../lib/firebase-admin'
import sgMail from '@sendgrid/mail'

if(process.env.SENDGRID_API_KEY){
  sgMail.setApiKey(process.env.SENDGRID_API_KEY)
}

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const {razorpay_order_id, razorpay_payment_id, razorpay_signature} = req.body
  if(!process.env.RAZORPAY_KEY_SECRET) return res.status(500).json({error:'server not configured'})

  const body = razorpay_order_id + '|' + razorpay_payment_id
  const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex')
  if(expectedSignature === razorpay_signature){
    // signature valid — update order doc
    try{
      // update order status
      const orderRef = adminDb.collection('orders').doc(razorpay_order_id)
      await orderRef.update({
        status:'paid',
        paymentId: razorpay_payment_id,
        paidAt: adminDb.FieldValue ? adminDb.FieldValue.serverTimestamp() : new Date()
      })

      // try to fetch order to get userId
      const orderSnap = await orderRef.get()
      const orderData = orderSnap.exists ? orderSnap.data() : null
      const userId = orderData?.userId
      let userEmail = null
      if(userId && adminAuth){
        try{
          const userRecord = await adminAuth.getUser(userId)
          userEmail = userRecord.email
        }catch(e){
          console.warn('Could not fetch user record for email', e)
        }
      }

      // send confirmation email if sendgrid configured and we have an email
      if(process.env.SENDGRID_API_KEY && process.env.SENDER_EMAIL && userEmail){
        const msg = {
          to: userEmail,
          from: process.env.SENDER_EMAIL,
          subject: 'Your Zivora Mart order is confirmed',
          text: `Thank you for your order. Order ID: ${razorpay_order_id}. Amount: ${(orderData?.amount || 0)/100}`,
          html: `<p>Thank you for your order.</p><p><strong>Order ID:</strong> ${razorpay_order_id}</p><p><strong>Amount:</strong> ₹${(orderData?.amount || 0)/100}</p>`
        }
        try{
          await sgMail.send(msg)
        }catch(e){
          console.error('SendGrid send error', e)
        }
      }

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

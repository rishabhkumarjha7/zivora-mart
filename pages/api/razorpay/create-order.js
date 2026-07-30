const Razorpay = require('razorpay')
import { adminDb } from '../../../lib/firebase-admin'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const { amount, currency = 'INR', receipt, userId } = req.body
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return res.status(500).json({ error: 'Razorpay keys not configured on server' })
  }

  try {
    const instance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    })

    const options = {
      amount: Math.round(Number(amount) * 100), // amount in paise
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
    }

    const order = await instance.orders.create(options)

    // persist order in Firestore (server-side) for later verification and fulfillment
    try {
      await adminDb.collection('orders').doc(order.id).set({
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
        razorpayOrderId: order.id,
        status: 'created',
        userId: userId || null,
        createdAt: adminDb.FieldValue ? adminDb.FieldValue.serverTimestamp() : new Date()
      })
    } catch (e) {
      // fallback: using admin SDK FieldValue requires admin.firestore.FieldValue - handle gracefully
      try {
        await adminDb.collection('orders').doc(order.id).set({
          amount: order.amount,
          currency: order.currency,
          receipt: order.receipt,
          razorpayOrderId: order.id,
          status: 'created',
          userId: userId || null,
          createdAt: new Date()
        })
      } catch (err) {
        console.error('Failed to persist order to Firestore', err)
      }
    }

    return res.status(200).json(order)
  } catch (err) {
    console.error('Razorpay create-order error', err)
    return res.status(500).json({ error: 'failed to create order' })
  }
}

import algoliasearch from 'algoliasearch'
import { adminAuth, adminDb } from '../../../lib/firebase-admin'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})

  // verify Firebase ID token from Authorization header
  const authHeader = req.headers.authorization || ''
  const parts = authHeader.split(' ')
  if(parts.length !== 2) return res.status(401).json({error:'missing auth'})
  const idToken = parts[1]

  try{
    const decoded = await adminAuth.verifyIdToken(idToken)
    const uid = decoded.uid
    // check admins collection
    const admDoc = await adminDb.collection('admins').doc(uid).get()
    if(!admDoc.exists) return res.status(403).json({error:'not admin'})

    const { product } = req.body
    if(!product) return res.status(400).json({error:'missing product'})

    if(!process.env.ALGOLIA_APP_ID || !process.env.ALGOLIA_ADMIN_KEY || !process.env.ALGOLIA_INDEX_NAME){
      return res.status(500).json({error:'algolia not configured'})
    }

    const client = algoliasearch(process.env.ALGOLIA_APP_ID, process.env.ALGOLIA_ADMIN_KEY)
    const index = client.initIndex(process.env.ALGOLIA_INDEX_NAME)

    // ensure objectID
    const record = {...product, objectID: product.id || product.objectID || (`prod_${Date.now()}`)}
    await index.saveObject(record)

    return res.status(200).json({ok:true, objectID: record.objectID})
  }catch(err){
    console.error('algolia index error', err)
    return res.status(500).json({error:'failed'})
  }
}

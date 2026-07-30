import { useState, useEffect } from 'react'

export default function CartDrawer(){
  const [count, setCount] = useState(0)
  useEffect(()=>{
    const c = Number(localStorage.getItem('z_cart')||0)
    setCount(c)
  },[])
  return (
    <div className="p-3 bg-white rounded shadow text-sm">
      Cart items: {count}
    </div>
  )
}

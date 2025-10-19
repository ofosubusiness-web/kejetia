import { useEffect, useRef } from 'react'

// This is a placeholder. Integrate Daily.co or other SDK for production.
export default function VideoCall(){
  const ref = useRef(null)
  useEffect(()=>{
    // Placeholder box
    if(ref.current) ref.current.innerText = 'Video call area (integrate Daily.co or other SDK)'
  },[])
  return <div ref={ref} className="max-w-4xl mx-auto p-6 bg-white rounded shadow h-80 flex items-center justify-center"></div>
}

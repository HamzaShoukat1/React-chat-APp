import type { ReactNode } from "react"

type props = {
  children: ReactNode
}

export default function FullscreenCard({children}:props) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="max-w-md w-full">
        {children}

      </div>
      
    </div>
  )
}
   

FullscreenCard.Body = function({children}:props){
  return  <div className="shadow bg-white p-6 rounded-lg">{children}</div>
}

FullscreenCard.BelowCard = function({children}:props){
  return <div className="mt-2 bg-white justify-center fleeex gap-3">{children}</div>
  
}
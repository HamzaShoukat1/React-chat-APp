import { useRef } from "react"


export default function Signup() {
  const userNmaeRef = useRef<HTMLInputElement>(null)
    const useEMailRef = useRef<HTMLInputElement>(null)
      const useImageRef = useRef<HTMLInputElement>(null)


  return (
    <>
        <h1 className=" text-3xl font-bold mb-8 text-center">Sign up</h1>
        <form className="grid grid-cols-[auto,1fr] gap-x-3 gap-y-5">
          <label htmlFor="label">USername</label>
          <input id="label" className="border border-gray-200" required ref={userNmaeRef} />
                    <label htmlFor="email">Email</label>
          <input  type="email" id="email" className="border border-gray-200" required ref={useEMailRef} />
                    <label htmlFor="imageUrl">ImageUrl</label>
          <input type="url"  id="imageUrl" className="border border-gray-200" required ref={useImageRef} />
          <button className="bg-gray-200 py-3 cursor-pointer">Create Account</button>


        </form>

    </>
  )
}

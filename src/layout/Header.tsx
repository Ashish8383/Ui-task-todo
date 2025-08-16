"use client"


import ReusableButton from "../components/button"
  
import useStore from "../lib/zustand/Store"
import { useState } from "react"
import { LogoutPopup } from "./logoutPopup"
import Cookie from "js-cookie"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

export function Header() {
    const useremail=useStore((state) => state.initialState.useremail)
    const [showLogoutPopup, setShowLogoutPopup] = useState(false)
    const route=useRouter()
    const [isLoggingOut, setIsLoggingOut] = useState(false)


  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true)
    Cookie.remove("token")
    route.push('/login')
    toast.success('logout successfully')
    await new Promise((resolve) => setTimeout(resolve, 2000))
   
    setIsLoggingOut(false)
    setShowLogoutPopup(false)
 
  }

  const handleLogoutCancel = () => {
    setShowLogoutPopup(false)
  }

  return (
    <>

    <header className="bg-white shadow-sm border-b border-pink-100 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center">
          <span className="text-gray-700 font-medium">Welcome {useremail}</span>
        </div>
        <ReusableButton
          variant="secondary"
          onClick={()=>setShowLogoutPopup(true)}
          className="bg-pink-100 text-pink-700 hover:bg-pink-200 border-pink-200"
        >
          Logout
        </ReusableButton>
      </div>
    </header>
     {showLogoutPopup&&<LogoutPopup
        isOpen={showLogoutPopup}
        onClose={handleLogoutCancel}
        onConfirm={handleLogoutConfirm}
        isLoading={isLoggingOut}
      />}
    </>
  )
}

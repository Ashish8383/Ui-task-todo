"use client"
import ReusableButton from "../components/button"
import { LogoutPopupProps } from "../lib/type"

export function LogoutPopup({ isOpen, onClose, onConfirm, isLoading }: LogoutPopupProps
) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/40 bg-opacity-50 flex items-center justify-center z-[9999]">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-sm w-full mx-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Confirm Logout</h3>
        <p className="text-gray-600 mb-6">Are you sure you want to logout?</p>

        <div className="flex gap-3 justify-end">
          <ReusableButton
            onClick={onClose}
            variant="secondary"
            disabled={isLoading}
            className="bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-200"
          >
            No
          </ReusableButton>
          <ReusableButton
            onClick={onConfirm}
            variant="primary"
            loading={isLoading}
            disabled={isLoading}
            className="bg-pink-600 text-white hover:bg-pink-700"
          >
            Yes
          </ReusableButton>
        </div>
      </div>
    </div>
  )
}

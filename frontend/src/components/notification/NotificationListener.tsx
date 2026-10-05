import { useEffect, useState } from "react"


import {
  connectNotifications,
  disconnectNotifications,
  type NotificationMessage,
} from "../../services/notificationService"

interface NotificationListenerProps {
  employeeId: number
}

function NotificationListener({
  employeeId,
}: NotificationListenerProps) {

  const [notifications, setNotifications] = useState<
    NotificationMessage[]
  >([])

  useEffect(() => {

    connectNotifications(
      employeeId,
      (notification) => {

        setNotifications((previous) => [
          notification,
          ...previous,
        ])
      },
    )

    return () => {
      disconnectNotifications()
    }

  }, [employeeId])

  if (notifications.length === 0) {
    return null
  }

  return (
    <div className="fixed right-5 top-5 z-50 w-80 space-y-3">

      {notifications.map((notification, index) => (

        <div
          key={index}
          className="rounded-lg border bg-white p-4 shadow-lg"
        >

          <div className="mb-1 font-semibold">
            {notification.title}
          </div>

          <div className="text-sm text-gray-600">
            {notification.message}
          </div>

          <div className="mt-2 text-xs text-gray-400">
            Type: {notification.type}
          </div>

        </div>

      ))}

    </div>
  )
}

export default NotificationListener
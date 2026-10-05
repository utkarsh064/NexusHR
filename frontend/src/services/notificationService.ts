import { Client } from "@stomp/stompjs"

const WS_URL = "ws://localhost:8082/ws"

export interface NotificationMessage {
  title: string
  message: string
  type: string
}

let stompClient: Client | null = null

export function connectNotifications(
  employeeId: number,
  onNotification: (notification: NotificationMessage) => void,
) {
  stompClient = new Client({
    brokerURL: WS_URL,

    reconnectDelay: 5000,

    onConnect: () => {
      console.log("WebSocket connected")

      stompClient?.subscribe(
        `/topic/notifications/${employeeId}`,
        (message) => {
          const notification: NotificationMessage =
            JSON.parse(message.body)

          onNotification(notification)
        },
      )

      console.log(
        `Subscribed to /topic/notifications/${employeeId}`,
      )
    },

    onStompError: (frame) => {
      console.error("STOMP error:", frame)
    },

    onWebSocketError: (error) => {
      console.error("WebSocket error:", error)
    },

    onDisconnect: () => {
      console.log("WebSocket disconnected")
    },
  })

  stompClient.activate()
}

export function disconnectNotifications() {
  if (stompClient) {
    stompClient.deactivate()
    stompClient = null
  }
}
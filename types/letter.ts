export interface Letter {
  id: string
  recipientEmail: string
  recipientName: string
  message: string
  isRead: boolean
  readAt: Date | null
  sentAt: Date
  senderId: string
  recipientId: string | null
  batchId: string
  emailSent: boolean
  emailSentAt: Date | null
  createdAt: Date
}

export interface LetterWithSender extends Letter {
  sender: {
    id: string
    name: string | null
    email: string
  }
}

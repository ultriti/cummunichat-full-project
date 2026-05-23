import React, { useEffect } from 'react'
import "./messages.css"
import useGetAllMessage from '../../../Contexts/useGetAllMessage'
import { useSelector } from 'react-redux'

const Messages = ({ selectedUser }) => {
  const { messages,message } = useSelector(store => store.onlineUsers)
  const socket = useSelector(store => store.socketio.socket)
  const fetchMessages = useGetAllMessage()

  useEffect(() => {
    
    fetchMessages() // initial load

    const handleNewMessage = (newMessage) => {
      // Only update if the message is relevant to this chat
      if (
        newMessage.sender_id === selectedUser._id ||
        newMessage.receiver_id === selectedUser._id
      ) {
        fetchMessages()
      }
    }

    if (socket) {
      socket.on('newMessage', handleNewMessage)
    }

    return () => {
      if (socket) {
        socket.off('newMessage', handleNewMessage)
      }
    }
  }, [selectedUser, socket])

  return (
    <div className='messages_frame'>
      {/* ...your UI */}
      <div className="message_content_frame_display">
        <div className="message_content_frame_display_cont">
          {messages && messages.map((message) => (
            <div
              key={message._id}
              className={`display_message ${message.sender_id === selectedUser._id ? "display_message_user" : "display_message_admin"}`}
            >
              <div className={`display_message_type ${message.sender_id === selectedUser._id ? "display_message_type_a" : "display_message_type_u"}`}>
                <p>{message.message}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Messages

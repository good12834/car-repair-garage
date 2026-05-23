import React, { useState, useEffect, useRef } from 'react'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm the Car Repair Garage assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const quickReplies = [
    { text: "Book an appointment", action: "book" },
    { text: "Service prices", action: "prices" },
    { text: "Business hours", action: "hours" },
    { text: "Location", action: "location" }
  ]

  const botResponses = {
    greeting: [
      "Hello! Welcome to Car Repair Garage. I'm here to help with any questions you might have.",
      "Hi there! Thanks for visiting Car Repair Garage. What can I assist you with today?"
    ],
    book: [
      "I'd be happy to help you schedule an appointment! You can book online through our website or call us directly at (555) 123-4567.",
      "Great! You can schedule your service appointment online by clicking the 'Book an Appointment' button, or give us a call at (555) 123-4567."
    ],
    prices: [
      "Our service prices vary depending on the specific work needed. For example:\n• Oil Change: $49.99\n• Brake Service: $149.99\n• Engine Tune-up: $199.99\n\nWe offer free estimates for all services!",
      "We provide transparent pricing with no hidden fees. Most services start with a free diagnostic. Would you like a quote for a specific service?"
    ],
    hours: [
      "Our business hours are:\n• Monday - Friday: 8:00 AM - 6:00 PM\n• Saturday: 8:00 AM - 4:00 PM\n• Sunday: Closed\n\nWe also offer 24/7 emergency towing services!",
      "We're open Monday through Saturday. For emergency services, we're available 24/7. Is there a specific day you'd like to visit?"
    ],
    location: [
      "We're located at 123 Main Street, City, State 12345. You can find us easily - we're right off the main highway with plenty of parking.",
      "Our address is 123 Main Street, City, State 12345. We have a large parking lot and are conveniently located near downtown."
    ],
    services: [
      "We offer comprehensive automotive services including:\n• Oil changes and maintenance\n• Brake repair and replacement\n• Engine diagnostics and repair\n• Tire services\n• Battery replacement\n• AC repair\n• Transmission service\n• Emergency towing",
      "Our services include routine maintenance, brake work, engine repair, tire services, and emergency assistance. What type of service are you looking for?"
    ],
    emergency: [
      "For emergencies, call us immediately at (555) 123-4567. We offer 24/7 towing and roadside assistance. Don't attempt to drive if it's unsafe!",
      "Emergency situations require immediate attention. Please call (555) 123-4567 right away for towing or roadside assistance. Your safety is our priority."
    ],
    warranty: [
      "We stand behind our work with comprehensive warranties on all repairs. Parts warranties vary by manufacturer, but labor is covered by our shop warranty.",
      "All our repairs come with a warranty. We use quality parts and our experienced technicians ensure lasting results."
    ]
  }

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase()

    if (message.includes('book') || message.includes('appointment') || message.includes('schedule')) {
      return botResponses.book[Math.floor(Math.random() * botResponses.book.length)]
    }
    if (message.includes('price') || message.includes('cost') || message.includes('how much')) {
      return botResponses.prices[Math.floor(Math.random() * botResponses.prices.length)]
    }
    if (message.includes('hour') || message.includes('open') || message.includes('time')) {
      return botResponses.hours[Math.floor(Math.random() * botResponses.hours.length)]
    }
    if (message.includes('where') || message.includes('location') || message.includes('address')) {
      return botResponses.location[Math.floor(Math.random() * botResponses.location.length)]
    }
    if (message.includes('service') || message.includes('what do you do')) {
      return botResponses.services[Math.floor(Math.random() * botResponses.services.length)]
    }
    if (message.includes('emergency') || message.includes('tow') || message.includes('breakdown')) {
      return botResponses.emergency[Math.floor(Math.random() * botResponses.emergency.length)]
    }
    if (message.includes('warranty') || message.includes('guarantee')) {
      return botResponses.warranty[Math.floor(Math.random() * botResponses.warranty.length)]
    }

    // Default responses
    const defaultResponses = [
      "I'd be happy to help with that! Could you please provide more details about what you're looking for?",
      "That's a great question! Let me connect you with one of our service advisors. In the meantime, can I help with booking an appointment?",
      "I'm here to assist you with all your automotive needs. Would you like information about our services or to schedule an appointment?"
    ]
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = (messageText = inputMessage) => {
    if (!messageText.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse = getBotResponse(messageText)
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000 + Math.random() * 2000)
  }

  const handleQuickReply = (reply) => {
    if (reply.action === 'book') {
      window.location.href = '/booking'
    } else {
      handleSendMessage(reply.text)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <div className="position-fixed bottom-0 end-0 m-4 z-50">
          <button
            onClick={() => setIsOpen(true)}
            className="btn btn-primary rounded-circle p-3 shadow-lg hover-scale"
            style={{
              background: 'linear-gradient(135deg, #ff8c00, #dc3545)',
              border: 'none',
              width: '60px',
              height: '60px'
            }}
          >
            <i className="fas fa-comments fs-5 text-white"></i>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              <i className="fas fa-question small"></i>
            </span>
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="position-fixed bottom-0 end-0 m-4 z-50" style={{ width: '380px', height: '500px' }}>
          <div className="card shadow-lg border-0 h-100">
            {/* Header */}
            <div className="card-header bg-gradient-primary text-white border-0 rounded-top-3 d-flex justify-content-between align-items-center py-3">
              <div className="d-flex align-items-center">
                <div className="bg-white bg-opacity-20 rounded-circle p-2 me-3">
                  <span className="fw-bold text-white">CRG</span>
                </div>
                <div>
                  <h6 className="mb-0 fw-bold">Car Repair Garage</h6>
                  <small className="opacity-75">Typically replies instantly</small>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="btn btn-link text-white p-0 border-0"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            {/* Messages */}
            <div className="card-body d-flex flex-column p-0">
              <div className="flex-grow-1 overflow-auto p-3" style={{ maxHeight: '300px' }}>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`d-flex mb-3 ${message.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
                  >
                    <div
                      className={`rounded-3 px-3 py-2 position-relative ${
                        message.sender === 'user'
                          ? 'bg-gradient-primary text-white'
                          : 'bg-light text-dark'
                      }`}
                      style={{ maxWidth: '85%' }}
                    >
                      <p className="mb-1 small whitespace-pre-line">{message.text}</p>
                      <small className={`opacity-75 ${message.sender === 'user' ? 'text-white-50' : 'text-muted'}`}>
                        {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </small>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="d-flex justify-content-start mb-3">
                    <div className="bg-light rounded-3 px-3 py-2">
                      <div className="d-flex gap-1">
                        <div className="bg-secondary rounded-circle" style={{ width: '8px', height: '8px', animation: 'bounce 1s infinite' }}></div>
                        <div className="bg-secondary rounded-circle" style={{ width: '8px', height: '8px', animation: 'bounce 1s infinite 0.1s' }}></div>
                        <div className="bg-secondary rounded-circle" style={{ width: '8px', height: '8px', animation: 'bounce 1s infinite 0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Replies */}
              {messages.length === 1 && (
                <div className="px-3 pb-2">
                  <div className="d-flex flex-wrap gap-2">
                    {quickReplies.map((reply, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickReply(reply)}
                        className="btn btn-outline-secondary btn-sm rounded-pill border"
                      >
                        {reply.text}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="border-top bg-light rounded-bottom-3">
                <div className="p-3">
                  <div className="input-group">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message..."
                      className="form-control border-end-0"
                    />
                    <button
                      onClick={() => handleSendMessage()}
                      disabled={!inputMessage.trim()}
                      className="btn btn-primary border-start-0"
                      style={{
                        background: 'linear-gradient(135deg, #ff8c00, #dc3545)',
                        border: 'none'
                      }}
                    >
                      <i className="fas fa-paper-plane"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .bg-gradient-primary {
            background: linear-gradient(135deg, #ff8c00, #dc3545) !important;
          }

          .hover-scale:hover {
            transform: scale(1.1);
            transition: transform 0.3s ease;
          }

          .whitespace-pre-line {
            white-space: pre-line;
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }

          .card {
            border-radius: 0.75rem;
          }

          .rounded-top-3 {
            border-top-left-radius: 0.75rem !important;
            border-top-right-radius: 0.75rem !important;
          }

          .rounded-bottom-3 {
            border-bottom-left-radius: 0.75rem !important;
            border-bottom-right-radius: 0.75rem !important;
          }
        `
      }} />
    </>
  )
}

export default ChatBot
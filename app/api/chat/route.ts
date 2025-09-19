import { type NextRequest, NextResponse } from "next/server"

// Mock AI responses for the chatbot
const responses = [
  "I understand you're going through a difficult time. Can you tell me more about what's been on your mind?",
  "That sounds really challenging. It's completely normal to feel this way. What usually helps you feel better?",
  "Thank you for sharing that with me. Have you tried any breathing exercises or mindfulness techniques?",
  "I hear you. Sometimes talking about our feelings can be the first step toward feeling better. How are you taking care of yourself today?",
  "It's great that you're reaching out. Remember, seeking help is a sign of strength. What would make you feel more supported right now?",
  "I appreciate you opening up. Everyone's mental health journey is unique. What are some things that bring you joy or peace?",
  "That's a very valid concern. Many people experience similar feelings. Have you considered speaking with a counselor or therapist?",
  "Your feelings are important and valid. Sometimes it helps to break things down into smaller, manageable steps. What's one small thing you could do for yourself today?",
]

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Select a response based on message content or randomly
    let response = responses[Math.floor(Math.random() * responses.length)]

    // Simple keyword-based responses for better interaction
    const lowerMessage = message.toLowerCase()
    if (lowerMessage.includes("anxious") || lowerMessage.includes("anxiety")) {
      response =
        "I understand you're feeling anxious. Anxiety can be overwhelming, but there are techniques that can help. Try the 4-7-8 breathing technique: breathe in for 4, hold for 7, exhale for 8. Would you like me to guide you through some other coping strategies?"
    } else if (lowerMessage.includes("sad") || lowerMessage.includes("depressed")) {
      response =
        "I'm sorry you're feeling this way. It's important to acknowledge these feelings. Remember that it's okay to not be okay sometimes. Have you been able to do any activities that usually bring you comfort?"
    } else if (lowerMessage.includes("stress") || lowerMessage.includes("overwhelmed")) {
      response =
        "Feeling stressed and overwhelmed is very common. Let's try to break things down. What's the most pressing thing on your mind right now? Sometimes focusing on one thing at a time can help reduce that overwhelming feeling."
    } else if (lowerMessage.includes("help") || lowerMessage.includes("support")) {
      response =
        "I'm here to support you. If you're in crisis, please reach out to a mental health professional or call a crisis hotline. For ongoing support, I can help you explore coping strategies, mindfulness techniques, or just listen. What kind of help would be most useful right now?"
    }

    return NextResponse.json({
      response,
      conversationId: conversationId || Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Chat error:", error)
    return NextResponse.json({ error: "Failed to process message" }, { status: 500 })
  }
}

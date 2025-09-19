"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Brain, Send, ArrowLeft, Heart, AlertTriangle, Lightbulb, Shield } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
  mood?: "happy" | "sad" | "anxious" | "calm" | "stressed" | "crisis"
  suggestions?: string[]
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I'm your AI mental health companion. I'm here to listen and support you. How are you feeling today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [currentMood, setCurrentMood] = useState<string | null>(null)
  const [showCrisisAlert, setShowCrisisAlert] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const { toast } = useToast()

  // Mock AI responses with mood detection and crisis detection
  const getAIResponse = (userMessage: string): { content: string; mood?: string; suggestions?: string[] } => {
    const lowerMessage = userMessage.toLowerCase()

    // Crisis detection - enhanced
    if (
      lowerMessage.includes("suicide") ||
      lowerMessage.includes("kill myself") ||
      lowerMessage.includes("self-harm") ||
      lowerMessage.includes("hurt myself") ||
      lowerMessage.includes("end it all") ||
      lowerMessage.includes("don't want to live") ||
      lowerMessage.includes("better off dead")
    ) {
      setShowCrisisAlert(true)
      return {
        content:
          "I'm really concerned about you right now. Your safety is the most important thing. Please reach out to a crisis helpline immediately:\n\n• National Suicide Prevention Lifeline: 988\n• Crisis Text Line: Text HOME to 741741\n\nYou don't have to go through this alone. There are people who want to help you. Would you like me to help you find more crisis resources?",
        mood: "crisis",
        suggestions: ["View Crisis Resources", "Call 988 Now", "Text Crisis Line", "Find Local Help"],
      }
    }

    // Mood detection and responses
    if (lowerMessage.includes("anxious") || lowerMessage.includes("worried") || lowerMessage.includes("panic")) {
      return {
        content:
          "I hear that you're feeling anxious. That's a really difficult feeling to experience. Anxiety is your mind's way of trying to protect you, but I know it can feel overwhelming. Would you like to try a breathing exercise or talk about what's making you feel this way?",
        mood: "anxious",
        suggestions: ["Try breathing exercise", "Practice grounding technique", "Listen to calming music"],
      }
    }

    if (lowerMessage.includes("sad") || lowerMessage.includes("depressed") || lowerMessage.includes("down")) {
      return {
        content:
          "I'm sorry you're feeling sad right now. It takes courage to share these feelings, and I want you to know that what you're experiencing is valid. Sometimes sadness can feel heavy, but you don't have to carry it alone. What's been weighing on your mind lately?",
        mood: "sad",
        suggestions: ["Write in a journal", "Take a gentle walk", "Connect with a friend"],
      }
    }

    if (
      lowerMessage.includes("stressed") ||
      lowerMessage.includes("overwhelmed") ||
      lowerMessage.includes("pressure")
    ) {
      return {
        content:
          "Stress can feel really overwhelming, especially when there's a lot on your plate. It sounds like you're dealing with quite a bit right now. Let's take this one step at a time. What's the biggest source of stress for you today?",
        mood: "stressed",
        suggestions: ["Break tasks into smaller steps", "Practice mindfulness", "Take regular breaks"],
      }
    }

    if (
      lowerMessage.includes("happy") ||
      lowerMessage.includes("good") ||
      lowerMessage.includes("great") ||
      lowerMessage.includes("excited")
    ) {
      return {
        content:
          "It's wonderful to hear that you're feeling good! I love seeing you in a positive space. These moments of happiness are so important to acknowledge and celebrate. What's been bringing you joy lately?",
        mood: "happy",
        suggestions: ["Keep a gratitude journal", "Share your joy with others", "Plan something fun"],
      }
    }

    // Default supportive responses
    const defaultResponses = [
      "Thank you for sharing that with me. I'm here to listen and support you through whatever you're experiencing.",
      "I appreciate you opening up. Your feelings are valid, and it's okay to feel whatever you're feeling right now.",
      "That sounds like a lot to process. Would you like to talk more about what's on your mind?",
      "I'm glad you're taking the time to check in with yourself. How can I best support you today?",
    ]

    return {
      content: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
      mood: "calm",
    }
  }

  const sendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(
      () => {
        const aiResponse = getAIResponse(inputMessage)

        if (aiResponse.mood) {
          setCurrentMood(aiResponse.mood)
        }

        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: aiResponse.content,
          sender: "ai",
          timestamp: new Date(),
          mood: aiResponse.mood as any,
          suggestions: aiResponse.suggestions,
        }

        setMessages((prev) => [...prev, aiMessage])
        setIsTyping(false)

        // Show crisis alert if needed
        if (aiResponse.mood === "crisis") {
          toast({
            title: "Crisis Support Available",
            description: "Please reach out for immediate help if you're in crisis.",
            variant: "destructive",
          })
        }
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion === "View Crisis Resources") {
      window.location.href = "/crisis"
    } else if (suggestion === "Call 988 Now") {
      window.open("tel:988")
    } else if (suggestion === "Text Crisis Line") {
      window.open("sms:741741?body=HOME")
    } else if (suggestion.includes("breathing")) {
      window.location.href = "/wellness"
    } else if (suggestion.includes("journal")) {
      window.location.href = "/mood"
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const getMoodColor = (mood?: string) => {
    switch (mood) {
      case "happy":
        return "bg-green-100 text-green-800 border-green-200"
      case "sad":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "anxious":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "stressed":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "calm":
        return "bg-teal-100 text-teal-800 border-teal-200"
      case "crisis":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getMoodIcon = (mood?: string) => {
    switch (mood) {
      case "crisis":
        return <AlertTriangle className="w-3 h-3" />
      default:
        return <Heart className="w-3 h-3" />
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Crisis Alert */}
      {showCrisisAlert && (
        <Alert className="m-4 border-red-200 bg-red-50">
          <Shield className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-700">
            If you're in immediate danger, please call 911 or go to your nearest emergency room.
            <Button
              variant="link"
              className="p-0 h-auto text-red-800 underline ml-2"
              onClick={() => (window.location.href = "/crisis")}
            >
              View all crisis resources
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-manrope font-semibold">AI Companion</h1>
              <p className="text-xs text-muted-foreground">Always here to listen</p>
            </div>
          </div>
          {currentMood && (
            <Badge variant="outline" className={getMoodColor(currentMood)}>
              {getMoodIcon(currentMood)}
              <span className="ml-1 capitalize">{currentMood}</span>
            </Badge>
          )}
        </div>
      </header>

      {/* Chat Messages */}
      <div className="flex-1 container mx-auto p-4">
        <ScrollArea className="h-[calc(100vh-200px)]" ref={scrollAreaRef}>
          <div className="space-y-4 pb-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.sender === "ai" && (
                  <Avatar className="w-8 h-8 mt-1">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      <Brain className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}

                <div className={`max-w-[80%] ${message.sender === "user" ? "order-first" : ""}`}>
                  <Card
                    className={`${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground border-primary/20"
                        : "bg-card border-border/50"
                    }`}
                  >
                    <CardContent className="p-3">
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                      {message.suggestions && (
                        <div className="mt-3 space-y-2">
                          <p className="text-xs font-medium opacity-80">Suggested actions:</p>
                          <div className="flex flex-wrap gap-1">
                            {message.suggestions.map((suggestion, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="text-xs cursor-pointer hover:bg-secondary/80"
                                onClick={() => handleSuggestionClick(suggestion)}
                              >
                                <Lightbulb className="w-3 h-3 mr-1" />
                                {suggestion}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                  <p className="text-xs text-muted-foreground mt-1 px-1">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>

                {message.sender === "user" && (
                  <Avatar className="w-8 h-8 mt-1">
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">You</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 justify-start">
                <Avatar className="w-8 h-8 mt-1">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    <Brain className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <Card className="bg-card border-border/50">
                  <CardContent className="p-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                      <div
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* Message Input */}
      <div className="border-t border-border/50 bg-card/50 p-4">
        <div className="container mx-auto">
          <div className="flex gap-2">
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share what's on your mind..."
              className="flex-1 h-11"
              disabled={isTyping}
            />
            <Button onClick={sendMessage} disabled={!inputMessage.trim() || isTyping} size="sm" className="h-11 px-4">
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            This AI companion is here to support you, but is not a replacement for professional mental health care.
          </p>
        </div>
      </div>
    </div>
  )
}

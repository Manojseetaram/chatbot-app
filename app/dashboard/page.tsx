"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, MessageCircle, Heart, TrendingUp, Settings, LogOut, Lightbulb, Stethoscope } from "lucide-react"

export default function DashboardPage() {
  const [user] = useState({ name: "Alex", email: "alex@example.com" })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-manrope font-bold">MindCare</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome back, {user.name}</span>
            <Button variant="ghost" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => (window.location.href = "/")}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-manrope font-bold mb-2">Your Wellness Dashboard</h1>
          <p className="text-muted-foreground">Track your mental health journey and access support tools</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {/* Chat Card */}
          <Card
            className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => (window.location.href = "/chat")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-manrope">AI Chat</CardTitle>
                  <CardDescription>Start a conversation</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Chat with your AI companion for support and guidance</p>
              <Button className="w-full" onClick={() => (window.location.href = "/chat")}>
                Start Chatting
              </Button>
            </CardContent>
          </Card>

          {/* Mood Tracking Card */}
          <Card
            className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => (window.location.href = "/mood")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <CardTitle className="font-manrope">Mood Check</CardTitle>
                  <CardDescription>How are you feeling?</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Track your daily mood and emotional patterns</p>
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => (window.location.href = "/mood")}
              >
                Log Mood
              </Button>
            </CardContent>
          </Card>

          <Card
            className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => (window.location.href = "/wellness")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-chart-1/10 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-chart-1" />
                </div>
                <div>
                  <CardTitle className="font-manrope">Wellness</CardTitle>
                  <CardDescription>Activities & exercises</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Access guided activities and wellness exercises</p>
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => (window.location.href = "/wellness")}
              >
                Explore Activities
              </Button>
            </CardContent>
          </Card>

          {/* Consultation Card */}
          <Card
            className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => (window.location.href = "/consultation")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="font-manrope">Consultation</CardTitle>
                  <CardDescription>Talk to professionals</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Book sessions with licensed mental health professionals
              </p>
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => (window.location.href = "/consultation")}
              >
                Book Session
              </Button>
            </CardContent>
          </Card>

          {/* Progress Card */}
          <Card
            className="border-border/50 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => (window.location.href = "/progress")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <CardTitle className="font-manrope">Progress</CardTitle>
                  <CardDescription>View your journey</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">See your mental wellness trends and achievements</p>
              <Button
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => (window.location.href = "/progress")}
              >
                View Progress
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">7</div>
              <div className="text-sm text-muted-foreground">Days Active</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">12</div>
              <div className="text-sm text-muted-foreground">Conversations</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-secondary">85%</div>
              <div className="text-sm text-muted-foreground">Positive Mood</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-chart-1">3</div>
              <div className="text-sm text-muted-foreground">Achievements</div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Heart, Shield, Users } from "lucide-react"
import { LoginForm } from "@/components/auth/login-form"
import { SignUpForm } from "@/components/auth/signup-form"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"

export default function HomePage() {
  const [authMode, setAuthMode] = useState<"login" | "signup" | "forgot" | null>(null)

  if (authMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-card to-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {authMode === "login" && (
            <LoginForm
              onBack={() => setAuthMode(null)}
              onForgotPassword={() => setAuthMode("forgot")}
              onSignUp={() => setAuthMode("signup")}
            />
          )}
          {authMode === "signup" && (
            <SignUpForm onBack={() => setAuthMode(null)} onLogin={() => setAuthMode("login")} />
          )}
          {authMode === "forgot" && <ForgotPasswordForm onBack={() => setAuthMode("login")} />}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-background">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-manrope font-bold text-foreground">MindCare</span>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setAuthMode("login")}>
              Sign In
            </Button>
            <Button onClick={() => setAuthMode("signup")}>Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-manrope font-bold text-balance mb-6">
            Your AI-Powered
            <span className="text-primary"> Mental Health</span>
            <br />
            Companion
          </h1>
          <p className="text-xl text-muted-foreground text-pretty mb-8 leading-relaxed">
            24/7 empathetic conversations, mood tracking, and personalized wellness support designed for students and
            young professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => setAuthMode("signup")} className="text-lg px-8">
              Start Your Journey
            </Button>
            <Button size="lg" variant="outline" onClick={() => setAuthMode("login")} className="text-lg px-8">
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-manrope font-bold mb-4">Why Choose MindCare?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive mental health support tailored to your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-border/50 hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="font-manrope">AI Conversations</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Engage in meaningful conversations with our empathetic AI trained in mental health support
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <CardTitle className="font-manrope">Mood Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Monitor your emotional well-being with intelligent mood detection and progress insights
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <CardTitle className="font-manrope">Crisis Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Immediate access to crisis resources and emergency support when you need it most
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-border/50 hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-chart-1/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-chart-1" />
              </div>
              <CardTitle className="font-manrope">Personalized Care</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Tailored wellness suggestions, coping strategies, and resources based on your unique needs
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50">
        <div className="container mx-auto px-4 py-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-manrope font-semibold">MindCare</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Your mental health matters. Take the first step towards better well-being today.
          </p>
        </div>
      </footer>
    </div>
  )
}

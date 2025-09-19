"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AlertTriangle, ArrowLeft, Phone, MessageSquare, Clock, Heart, Shield, ExternalLink } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface CrisisResource {
  id: string
  name: string
  description: string
  phone?: string
  text?: string
  website?: string
  available: string
  category: "suicide" | "crisis" | "mental-health" | "substance" | "domestic" | "lgbtq" | "youth"
  urgent?: boolean
}

const crisisResources: CrisisResource[] = [
  {
    id: "1",
    name: "988 Suicide & Crisis Lifeline",
    description: "Free, confidential support for people in distress and prevention resources",
    phone: "988",
    text: "Text 'HELLO' to 741741",
    website: "https://988lifeline.org",
    available: "24/7",
    category: "suicide",
    urgent: true,
  },
  {
    id: "2",
    name: "Crisis Text Line",
    description: "Free, 24/7 support for those in crisis via text message",
    text: "Text 'HOME' to 741741",
    website: "https://crisistextline.org",
    available: "24/7",
    category: "crisis",
    urgent: true,
  },
  {
    id: "3",
    name: "SAMHSA National Helpline",
    description: "Treatment referral and information service for mental health and substance use disorders",
    phone: "1-800-662-4357",
    website: "https://samhsa.gov",
    available: "24/7",
    category: "mental-health",
  },
  {
    id: "4",
    name: "National Domestic Violence Hotline",
    description: "Confidential support for domestic violence survivors and their loved ones",
    phone: "1-800-799-7233",
    text: "Text 'START' to 88788",
    website: "https://thehotline.org",
    available: "24/7",
    category: "domestic",
  },
  {
    id: "5",
    name: "The Trevor Project",
    description: "Crisis intervention and suicide prevention for LGBTQ+ young people",
    phone: "1-866-488-7386",
    text: "Text 'START' to 678-678",
    website: "https://thetrevorproject.org",
    available: "24/7",
    category: "lgbtq",
  },
  {
    id: "6",
    name: "National Child Abuse Hotline",
    description: "Professional crisis counselors for children and adults concerned about child abuse",
    phone: "1-800-4-A-CHILD (1-800-422-4453)",
    website: "https://childhelp.org",
    available: "24/7",
    category: "youth",
  },
]

const copingStrategies = [
  {
    title: "Grounding Technique (5-4-3-2-1)",
    description: "Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste",
  },
  {
    title: "Deep Breathing",
    description: "Breathe in for 4 counts, hold for 4, breathe out for 6. Repeat until you feel calmer",
  },
  {
    title: "Safe Person Contact",
    description: "Reach out to a trusted friend, family member, or mental health professional",
  },
  {
    title: "Remove Means",
    description: "If you're having thoughts of self-harm, remove or secure any means of harm",
  },
  {
    title: "Go to Safe Space",
    description: "Move to a public place or stay with someone you trust until the crisis passes",
  },
]

export default function CrisisPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const filteredResources =
    selectedCategory === "all"
      ? crisisResources
      : crisisResources.filter((resource) => resource.category === selectedCategory)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "suicide":
        return "bg-red-100 text-red-800 border-red-200"
      case "crisis":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "mental-health":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "substance":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "domestic":
        return "bg-pink-100 text-pink-800 border-pink-200"
      case "lgbtq":
        return "bg-rainbow-100 text-rainbow-800 border-rainbow-200"
      case "youth":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-manrope font-semibold">Crisis Support</h1>
              <p className="text-xs text-muted-foreground">Immediate help and resources</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 max-w-4xl">
        {/* Emergency Alert */}
        <Alert className="mb-6 border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertTitle className="text-red-800">If you're in immediate danger</AlertTitle>
          <AlertDescription className="text-red-700">
            Call 911 (US), 999 (UK), or your local emergency number immediately. If you're having thoughts of suicide or
            self-harm, please reach out for help right now.
          </AlertDescription>
        </Alert>

        {/* Quick Access */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <Card className="border-red-200 bg-red-50">
            <CardHeader className="pb-3">
              <CardTitle className="font-manrope text-red-800 flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call 988
              </CardTitle>
              <CardDescription className="text-red-700">Suicide & Crisis Lifeline - Available 24/7</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white" onClick={() => window.open("tel:988")}>
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardHeader className="pb-3">
              <CardTitle className="font-manrope text-blue-800 flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Text for Help
              </CardTitle>
              <CardDescription className="text-blue-700">Crisis Text Line - Text HOME to 741741</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => window.open("sms:741741?body=HOME")}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Send Text
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Immediate Coping Strategies */}
        <Card className="border-border/50 mb-6">
          <CardHeader>
            <CardTitle className="font-manrope flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              Immediate Coping Strategies
            </CardTitle>
            <CardDescription>Try these techniques while waiting for professional help</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {copingStrategies.map((strategy, index) => (
                <div key={index} className="p-4 rounded-lg border border-border/50 bg-card/50">
                  <h4 className="font-medium mb-2">{strategy.title}</h4>
                  <p className="text-sm text-muted-foreground">{strategy.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
          >
            All Resources
          </Button>
          <Button
            variant={selectedCategory === "suicide" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("suicide")}
          >
            Suicide Prevention
          </Button>
          <Button
            variant={selectedCategory === "crisis" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("crisis")}
          >
            Crisis Support
          </Button>
          <Button
            variant={selectedCategory === "mental-health" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("mental-health")}
          >
            Mental Health
          </Button>
          <Button
            variant={selectedCategory === "lgbtq" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("lgbtq")}
          >
            LGBTQ+ Support
          </Button>
        </div>

        {/* Crisis Resources */}
        <div className="space-y-4">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className={`border-border/50 ${resource.urgent ? "ring-2 ring-red-200" : ""}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="font-manrope">{resource.name}</CardTitle>
                      {resource.urgent && (
                        <Badge variant="destructive" className="text-xs">
                          URGENT
                        </Badge>
                      )}
                      <Badge variant="outline" className={getCategoryColor(resource.category)}>
                        {resource.category.replace("-", " ")}
                      </Badge>
                    </div>
                    <CardDescription className="leading-relaxed">{resource.description}</CardDescription>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {resource.available}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-3">
                  {resource.phone && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`tel:${resource.phone}`)}
                      className="flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      {resource.phone}
                    </Button>
                  )}
                  {resource.text && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`sms:${resource.text.split(" ").pop()}`)}
                      className="flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      {resource.text}
                    </Button>
                  )}
                  {resource.website && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(resource.website, "_blank")}
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Website
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Support */}
        <Card className="border-border/50 mt-6">
          <CardHeader>
            <CardTitle className="font-manrope">Remember</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">• You are not alone. There are people who want to help you.</p>
            <p className="text-sm leading-relaxed">• Crisis feelings are temporary. They will pass.</p>
            <p className="text-sm leading-relaxed">• Reaching out for help is a sign of strength, not weakness.</p>
            <p className="text-sm leading-relaxed">
              • Your life has value and meaning, even when it doesn't feel that way.
            </p>
            <Separator className="my-4" />
            <p className="text-xs text-muted-foreground">
              This app is not a substitute for professional mental health care. If you're experiencing a mental health
              emergency, please contact emergency services or a crisis hotline immediately.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

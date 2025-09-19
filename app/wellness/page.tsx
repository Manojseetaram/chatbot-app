"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Wind,
  Book,
  Music,
  Dumbbell,
  Moon,
  Heart,
  Lightbulb,
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  Timer,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface WellnessActivity {
  id: string
  title: string
  description: string
  category: "breathing" | "meditation" | "exercise" | "journaling" | "music" | "sleep"
  duration: number // in minutes
  difficulty: "beginner" | "intermediate" | "advanced"
  icon: any
  instructions?: string[]
  completed?: boolean
}

const wellnessActivities: WellnessActivity[] = [
  {
    id: "1",
    title: "4-7-8 Breathing",
    description: "A calming breathing technique to reduce anxiety and promote relaxation",
    category: "breathing",
    duration: 5,
    difficulty: "beginner",
    icon: Wind,
    instructions: [
      "Sit comfortably with your back straight",
      "Exhale completely through your mouth",
      "Inhale through your nose for 4 counts",
      "Hold your breath for 7 counts",
      "Exhale through your mouth for 8 counts",
      "Repeat this cycle 3-4 times",
    ],
  },
  {
    id: "2",
    title: "Body Scan Meditation",
    description: "Progressive relaxation technique to release tension and increase awareness",
    category: "meditation",
    duration: 15,
    difficulty: "beginner",
    icon: Heart,
    instructions: [
      "Lie down comfortably and close your eyes",
      "Start by focusing on your toes",
      "Notice any sensations without judgment",
      "Slowly move your attention up through your body",
      "Spend 30 seconds on each body part",
      "End by taking three deep breaths",
    ],
  },
  {
    id: "3",
    title: "Gratitude Journaling",
    description: "Write down three things you're grateful for to boost positive emotions",
    category: "journaling",
    duration: 10,
    difficulty: "beginner",
    icon: Book,
    instructions: [
      "Find a quiet space with pen and paper",
      "Think about your day or recent experiences",
      "Write down 3 specific things you're grateful for",
      "For each item, write why you're grateful",
      "Include both big and small moments",
      "Read your entries and feel the positive emotions",
    ],
  },
  {
    id: "4",
    title: "Gentle Stretching",
    description: "Simple stretches to release physical tension and improve mood",
    category: "exercise",
    duration: 10,
    difficulty: "beginner",
    icon: Dumbbell,
    instructions: [
      "Start with neck rolls - 5 in each direction",
      "Shoulder shrugs - lift and release 10 times",
      "Arm circles - 10 forward, 10 backward",
      "Gentle spinal twist while seated",
      "Forward fold - reach toward your toes",
      "Hold each stretch for 30 seconds",
    ],
  },
  {
    id: "5",
    title: "Calming Nature Sounds",
    description: "Listen to peaceful nature sounds to reduce stress and anxiety",
    category: "music",
    duration: 20,
    difficulty: "beginner",
    icon: Music,
    instructions: [
      "Find a comfortable position",
      "Put on headphones if available",
      "Close your eyes and focus on the sounds",
      "Let your mind wander naturally",
      "If thoughts arise, gently return to the sounds",
      "Continue for the full duration",
    ],
  },
  {
    id: "6",
    title: "Sleep Preparation Routine",
    description: "Wind down activities to prepare your mind and body for restful sleep",
    category: "sleep",
    duration: 30,
    difficulty: "beginner",
    icon: Moon,
    instructions: [
      "Dim the lights 1 hour before bed",
      "Put away electronic devices",
      "Take a warm shower or bath",
      "Practice gentle stretching",
      "Read a calming book",
      "Practice deep breathing in bed",
    ],
  },
]

const motivationalQuotes = [
  "You are stronger than you think and more resilient than you know.",
  "Every small step forward is progress worth celebrating.",
  "Your mental health is just as important as your physical health.",
  "It's okay to not be okay. What matters is that you're taking care of yourself.",
  "Healing is not linear, and that's perfectly normal.",
  "You deserve compassion, especially from yourself.",
]

export default function WellnessPage() {
  const [selectedActivity, setSelectedActivity] = useState<WellnessActivity | null>(null)
  const [isActivityActive, setIsActivityActive] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [completedActivities, setCompletedActivities] = useState<string[]>([])
  const [dailyQuote, setDailyQuote] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    // Set daily quote
    const today = new Date().getDate()
    setDailyQuote(motivationalQuotes[today % motivationalQuotes.length])

    // Load completed activities from localStorage (mock)
    const completed = localStorage.getItem("completedActivities")
    if (completed) {
      setCompletedActivities(JSON.parse(completed))
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isActivityActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsActivityActive(false)
            completeActivity()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isActivityActive, timeRemaining])

  const startActivity = (activity: WellnessActivity) => {
    setSelectedActivity(activity)
    setTimeRemaining(activity.duration * 60) // Convert to seconds
    setIsActivityActive(true)
  }

  const pauseActivity = () => {
    setIsActivityActive(false)
  }

  const resumeActivity = () => {
    setIsActivityActive(true)
  }

  const resetActivity = () => {
    setIsActivityActive(false)
    setTimeRemaining(selectedActivity ? selectedActivity.duration * 60 : 0)
  }

  const completeActivity = () => {
    if (selectedActivity) {
      const newCompleted = [...completedActivities, selectedActivity.id]
      setCompletedActivities(newCompleted)
      localStorage.setItem("completedActivities", JSON.stringify(newCompleted))

      toast({
        title: "Activity completed!",
        description: `Great job completing ${selectedActivity.title}. Keep up the good work!`,
      })
    }
    setSelectedActivity(null)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "breathing":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "meditation":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "exercise":
        return "bg-green-100 text-green-800 border-green-200"
      case "journaling":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "music":
        return "bg-pink-100 text-pink-800 border-pink-200"
      case "sleep":
        return "bg-indigo-100 text-indigo-800 border-indigo-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filterActivitiesByCategory = (category: string) => {
    return wellnessActivities.filter((activity) => activity.category === category)
  }

  if (selectedActivity) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border/50 bg-card/50 p-4">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => setSelectedActivity(null)}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <selectedActivity.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-manrope font-semibold">{selectedActivity.title}</h1>
                <p className="text-xs text-muted-foreground">Wellness Activity</p>
              </div>
            </div>
          </div>
        </header>

        {/* Activity Interface */}
        <div className="container mx-auto p-4 max-w-2xl">
          <Card className="border-border/50">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <selectedActivity.icon className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-manrope text-2xl">{selectedActivity.title}</CardTitle>
              <CardDescription className="text-lg">{selectedActivity.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Timer */}
              <div className="text-center">
                <div className="text-6xl font-mono font-bold text-primary mb-4">{formatTime(timeRemaining)}</div>
                <Progress
                  value={((selectedActivity.duration * 60 - timeRemaining) / (selectedActivity.duration * 60)) * 100}
                  className="w-full h-2 mb-6"
                />

                {/* Controls */}
                <div className="flex justify-center gap-4">
                  {!isActivityActive ? (
                    <Button onClick={resumeActivity} size="lg" className="px-8">
                      <Play className="w-5 h-5 mr-2" />
                      {timeRemaining === selectedActivity.duration * 60 ? "Start" : "Resume"}
                    </Button>
                  ) : (
                    <Button onClick={pauseActivity} size="lg" variant="outline" className="px-8 bg-transparent">
                      <Pause className="w-5 h-5 mr-2" />
                      Pause
                    </Button>
                  )}
                  <Button onClick={resetActivity} size="lg" variant="outline">
                    <RotateCcw className="w-5 h-5" />
                  </Button>
                  <Button onClick={completeActivity} size="lg" variant="outline">
                    <CheckCircle className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Instructions */}
              {selectedActivity.instructions && (
                <div className="space-y-3">
                  <h3 className="font-manrope font-semibold">Instructions:</h3>
                  <ol className="space-y-2">
                    {selectedActivity.instructions.map((instruction, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium text-primary flex-shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-sm leading-relaxed">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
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
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-manrope font-semibold">Wellness Center</h1>
              <p className="text-xs text-muted-foreground">Personalized wellness activities</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 max-w-6xl">
        {/* Daily Quote */}
        <Card className="border-border/50 mb-6 bg-gradient-to-r from-primary/5 to-accent/5">
          <CardContent className="p-6 text-center">
            <h2 className="font-manrope font-semibold mb-2">Daily Inspiration</h2>
            <p className="text-lg text-pretty italic text-foreground/80">"{dailyQuote}"</p>
          </CardContent>
        </Card>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{completedActivities.length}</div>
              <div className="text-sm text-muted-foreground">Activities Completed</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-accent">7</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-secondary">
                {Math.round((completedActivities.length / wellnessActivities.length) * 100)}%
              </div>
              <div className="text-sm text-muted-foreground">Activities Tried</div>
            </CardContent>
          </Card>
        </div>

        {/* Activities by Category */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="breathing">Breathing</TabsTrigger>
            <TabsTrigger value="meditation">Meditation</TabsTrigger>
            <TabsTrigger value="exercise">Exercise</TabsTrigger>
            <TabsTrigger value="journaling">Journal</TabsTrigger>
            <TabsTrigger value="music">Music</TabsTrigger>
            <TabsTrigger value="sleep">Sleep</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {wellnessActivities.map((activity) => {
                const Icon = activity.icon
                const isCompleted = completedActivities.includes(activity.id)

                return (
                  <Card key={activity.id} className="border-border/50 hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="font-manrope text-lg">{activity.title}</CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className={getCategoryColor(activity.category)}>
                                {activity.category}
                              </Badge>
                              <Badge variant="outline" className={getDifficultyColor(activity.difficulty)}>
                                {activity.difficulty}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        {isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="mb-4 leading-relaxed">{activity.description}</CardDescription>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Timer className="w-4 h-4" />
                          {activity.duration} min
                        </div>
                        <Button onClick={() => startActivity(activity)} size="sm">
                          Start Activity
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          {["breathing", "meditation", "exercise", "journaling", "music", "sleep"].map((category) => (
            <TabsContent key={category} value={category} className="space-y-4">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filterActivitiesByCategory(category).map((activity) => {
                  const Icon = activity.icon
                  const isCompleted = completedActivities.includes(activity.id)

                  return (
                    <Card key={activity.id} className="border-border/50 hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Icon className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1">
                              <CardTitle className="font-manrope text-lg">{activity.title}</CardTitle>
                              <Badge variant="outline" className={getDifficultyColor(activity.difficulty)}>
                                {activity.difficulty}
                              </Badge>
                            </div>
                          </div>
                          {isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <CardDescription className="mb-4 leading-relaxed">{activity.description}</CardDescription>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Timer className="w-4 h-4" />
                            {activity.duration} min
                          </div>
                          <Button onClick={() => startActivity(activity)} size="sm">
                            Start Activity
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}

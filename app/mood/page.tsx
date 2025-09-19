"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Smile, Frown, Meh, Heart, Zap, Cloud, Sun, CloudRain, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface MoodEntry {
  id: string
  date: Date
  mood: "very-happy" | "happy" | "neutral" | "sad" | "very-sad" | "anxious" | "calm" | "energetic" | "tired"
  intensity: number
  note?: string
  tags?: string[]
}

const moodOptions = [
  {
    value: "very-happy",
    label: "Very Happy",
    icon: Sparkles,
    color: "bg-green-500 hover:bg-green-600 text-white",
    description: "Feeling amazing and joyful",
  },
  {
    value: "happy",
    label: "Happy",
    icon: Smile,
    color: "bg-green-400 hover:bg-green-500 text-white",
    description: "Feeling good and positive",
  },
  {
    value: "calm",
    label: "Calm",
    icon: Sun,
    color: "bg-blue-400 hover:bg-blue-500 text-white",
    description: "Feeling peaceful and relaxed",
  },
  {
    value: "neutral",
    label: "Neutral",
    icon: Meh,
    color: "bg-gray-400 hover:bg-gray-500 text-white",
    description: "Feeling okay, neither good nor bad",
  },
  {
    value: "tired",
    label: "Tired",
    icon: Cloud,
    color: "bg-purple-400 hover:bg-purple-500 text-white",
    description: "Feeling drained or low energy",
  },
  {
    value: "anxious",
    label: "Anxious",
    icon: Zap,
    color: "bg-yellow-500 hover:bg-yellow-600 text-white",
    description: "Feeling worried or on edge",
  },
  {
    value: "sad",
    label: "Sad",
    icon: Frown,
    color: "bg-blue-500 hover:bg-blue-600 text-white",
    description: "Feeling down or melancholy",
  },
  {
    value: "very-sad",
    label: "Very Sad",
    icon: CloudRain,
    color: "bg-blue-600 hover:bg-blue-700 text-white",
    description: "Feeling very low or depressed",
  },
]

const commonTags = [
  "Work",
  "School",
  "Family",
  "Friends",
  "Health",
  "Sleep",
  "Exercise",
  "Social",
  "Stress",
  "Achievement",
  "Relationship",
  "Weather",
  "Money",
]

export default function MoodPage() {
  const [selectedMood, setSelectedMood] = useState<string>("")
  const [intensity, setIntensity] = useState(5)
  const [note, setNote] = useState("")
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([])
  const [isLogging, setIsLogging] = useState(false)
  const { toast } = useToast()

  // Load mock mood entries
  useEffect(() => {
    const mockEntries: MoodEntry[] = [
      {
        id: "1",
        date: new Date(Date.now() - 86400000), // Yesterday
        mood: "happy",
        intensity: 7,
        note: "Had a great day at work and went for a nice walk",
        tags: ["Work", "Exercise"],
      },
      {
        id: "2",
        date: new Date(Date.now() - 172800000), // 2 days ago
        mood: "anxious",
        intensity: 6,
        note: "Feeling stressed about upcoming presentation",
        tags: ["Work", "Stress"],
      },
      {
        id: "3",
        date: new Date(Date.now() - 259200000), // 3 days ago
        mood: "calm",
        intensity: 8,
        note: "Relaxing weekend, spent time with friends",
        tags: ["Friends", "Social"],
      },
    ]
    setMoodEntries(mockEntries)
  }, [])

  const handleMoodSubmit = () => {
    if (!selectedMood) {
      toast({
        title: "Please select a mood",
        description: "Choose how you're feeling to log your mood entry.",
        variant: "destructive",
      })
      return
    }

    setIsLogging(true)

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      date: selectedDate,
      mood: selectedMood as any,
      intensity,
      note: note.trim() || undefined,
      tags: selectedTags.length > 0 ? selectedTags : undefined,
    }

    setTimeout(() => {
      setMoodEntries((prev) => [newEntry, ...prev])

      // Reset form
      setSelectedMood("")
      setIntensity(5)
      setNote("")
      setSelectedTags([])
      setSelectedDate(new Date())

      setIsLogging(false)

      toast({
        title: "Mood logged successfully!",
        description: "Your mood entry has been saved to your wellness journal.",
      })
    }, 1000)
  }

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const getMoodIcon = (mood: string) => {
    const moodOption = moodOptions.find((m) => m.value === mood)
    return moodOption?.icon || Meh
  }

  const getMoodColor = (mood: string) => {
    const moodOption = moodOptions.find((m) => m.value === mood)
    return moodOption?.color || "bg-gray-400"
  }

  const getIntensityColor = (intensity: number) => {
    if (intensity >= 8) return "text-green-600"
    if (intensity >= 6) return "text-yellow-600"
    if (intensity >= 4) return "text-orange-600"
    return "text-red-600"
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
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-manrope font-semibold">Mood Tracker</h1>
              <p className="text-xs text-muted-foreground">Track your emotional wellness</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 max-w-4xl">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Mood Logging Section */}
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-manrope">How are you feeling?</CardTitle>
                <CardDescription>Select your current mood and add details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mood Selection */}
                <div className="space-y-3">
                  <Label>Choose your mood</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {moodOptions.map((mood) => {
                      const Icon = mood.icon
                      return (
                        <Button
                          key={mood.value}
                          variant={selectedMood === mood.value ? "default" : "outline"}
                          className={`h-auto p-3 flex flex-col gap-2 ${selectedMood === mood.value ? mood.color : ""}`}
                          onClick={() => setSelectedMood(mood.value)}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-xs font-medium">{mood.label}</span>
                        </Button>
                      )
                    })}
                  </div>
                  {selectedMood && (
                    <p className="text-sm text-muted-foreground">
                      {moodOptions.find((m) => m.value === selectedMood)?.description}
                    </p>
                  )}
                </div>

                {/* Intensity Slider */}
                <div className="space-y-3">
                  <Label>Intensity (1-10)</Label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Low</span>
                      <span className={`font-medium ${getIntensityColor(intensity)}`}>{intensity}/10</span>
                      <span>High</span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="space-y-3">
                  <Label>What's influencing your mood? (optional)</Label>
                  <div className="flex flex-wrap gap-2">
                    {commonTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant={selectedTags.includes(tag) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-primary/80"
                        onClick={() => toggleTag(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Note */}
                <div className="space-y-2">
                  <Label htmlFor="note">Add a note (optional)</Label>
                  <Textarea
                    id="note"
                    placeholder="What's on your mind? How was your day?"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>

                <Button onClick={handleMoodSubmit} className="w-full" disabled={isLogging}>
                  {isLogging ? "Logging mood..." : "Log Mood"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Mood History Section */}
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-manrope">Recent Entries</CardTitle>
                <CardDescription>Your mood tracking history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {moodEntries.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      No mood entries yet. Start by logging your first mood!
                    </p>
                  ) : (
                    moodEntries.slice(0, 5).map((entry) => {
                      const Icon = getMoodIcon(entry.mood)
                      return (
                        <div key={entry.id} className="flex gap-3 p-3 rounded-lg border border-border/50">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${getMoodColor(entry.mood)}`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium capitalize">{entry.mood.replace("-", " ")}</span>
                              <span className={`text-sm font-medium ${getIntensityColor(entry.intensity)}`}>
                                {entry.intensity}/10
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">
                              {entry.date.toLocaleDateString()} at{" "}
                              {entry.date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </p>
                            {entry.note && <p className="text-sm text-foreground mb-2 line-clamp-2">{entry.note}</p>}
                            {entry.tags && (
                              <div className="flex flex-wrap gap-1">
                                {entry.tags.map((tag) => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-manrope text-lg">This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">5</div>
                    <div className="text-xs text-muted-foreground">Entries logged</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">6.8</div>
                    <div className="text-xs text-muted-foreground">Average mood</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

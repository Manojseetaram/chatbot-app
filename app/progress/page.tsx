"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, TrendingUp, Heart, MessageCircle, Lightbulb, Star, Trophy, Flame } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface Achievement {
  id: string
  title: string
  description: string
  icon: any
  unlockedAt: Date
  category: "chat" | "mood" | "wellness" | "streak"
}

interface MoodData {
  date: string
  mood: number
  activities: number
}

interface WeeklyStats {
  week: string
  conversations: number
  moodEntries: number
  wellnessActivities: number
}

const mockMoodData: MoodData[] = [
  { date: "Mon", mood: 6, activities: 2 },
  { date: "Tue", mood: 7, activities: 3 },
  { date: "Wed", mood: 5, activities: 1 },
  { date: "Thu", mood: 8, activities: 4 },
  { date: "Fri", mood: 7, activities: 2 },
  { date: "Sat", mood: 9, activities: 3 },
  { date: "Sun", mood: 8, activities: 2 },
]

const mockWeeklyStats: WeeklyStats[] = [
  { week: "Week 1", conversations: 8, moodEntries: 5, wellnessActivities: 12 },
  { week: "Week 2", conversations: 12, moodEntries: 6, wellnessActivities: 15 },
  { week: "Week 3", conversations: 10, moodEntries: 7, wellnessActivities: 18 },
  { week: "Week 4", conversations: 15, moodEntries: 6, wellnessActivities: 20 },
]

const achievements: Achievement[] = [
  {
    id: "1",
    title: "First Steps",
    description: "Completed your first mood check-in",
    icon: Heart,
    unlockedAt: new Date(Date.now() - 86400000 * 6),
    category: "mood",
  },
  {
    id: "2",
    title: "Conversation Starter",
    description: "Had your first chat with the AI companion",
    icon: MessageCircle,
    unlockedAt: new Date(Date.now() - 86400000 * 5),
    category: "chat",
  },
  {
    id: "3",
    title: "Wellness Explorer",
    description: "Completed your first wellness activity",
    icon: Lightbulb,
    unlockedAt: new Date(Date.now() - 86400000 * 4),
    category: "wellness",
  },
  {
    id: "4",
    title: "Week Warrior",
    description: "Maintained a 7-day streak",
    icon: Flame,
    unlockedAt: new Date(Date.now() - 86400000 * 1),
    category: "streak",
  },
]

const COLORS = ["#0891b2", "#10b981", "#f59e0b", "#ef4444"]

export default function ProgressPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month" | "year">("week")
  const [userAchievements, setUserAchievements] = useState<Achievement[]>([])

  useEffect(() => {
    setUserAchievements(achievements)
  }, [])

  const moodDistribution = [
    { name: "Very Happy", value: 25, color: "#10b981" },
    { name: "Happy", value: 35, color: "#0891b2" },
    { name: "Neutral", value: 20, color: "#f59e0b" },
    { name: "Sad", value: 15, color: "#6366f1" },
    { name: "Anxious", value: 5, color: "#ef4444" },
  ]

  const getAchievementColor = (category: string) => {
    switch (category) {
      case "chat":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "mood":
        return "bg-pink-100 text-pink-800 border-pink-200"
      case "wellness":
        return "bg-green-100 text-green-800 border-green-200"
      case "streak":
        return "bg-orange-100 text-orange-800 border-orange-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const averageMood = mockMoodData.reduce((sum, day) => sum + day.mood, 0) / mockMoodData.length
  const totalActivities = mockMoodData.reduce((sum, day) => sum + day.activities, 0)
  const currentStreak = 7 // Mock streak data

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
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-manrope font-semibold">Progress Tracking</h1>
              <p className="text-xs text-muted-foreground">Your mental wellness journey</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 max-w-6xl">
        {/* Overview Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary">{averageMood.toFixed(1)}</div>
              <div className="text-sm text-muted-foreground">Average Mood</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Lightbulb className="w-6 h-6 text-accent" />
              </div>
              <div className="text-2xl font-bold text-accent">{totalActivities}</div>
              <div className="text-sm text-muted-foreground">Activities Completed</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Flame className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-2xl font-bold text-secondary">{currentStreak}</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-chart-1/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Trophy className="w-6 h-6 text-chart-1" />
              </div>
              <div className="text-2xl font-bold text-chart-1">{userAchievements.length}</div>
              <div className="text-sm text-muted-foreground">Achievements</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="mood">Mood Trends</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Weekly Progress Chart */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-manrope">Weekly Progress</CardTitle>
                  <CardDescription>Your activity across different areas</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={mockWeeklyStats}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="conversations" fill="#0891b2" name="Conversations" />
                      <Bar dataKey="moodEntries" fill="#10b981" name="Mood Entries" />
                      <Bar dataKey="wellnessActivities" fill="#f59e0b" name="Wellness Activities" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Mood Distribution */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-manrope">Mood Distribution</CardTitle>
                  <CardDescription>How you've been feeling lately</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={moodDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {moodDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Goals Progress */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-manrope">Monthly Goals</CardTitle>
                <CardDescription>Track your progress towards wellness goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Daily mood check-ins</span>
                    <span>21/30</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Wellness activities</span>
                    <span>45/60</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>AI conversations</span>
                    <span>18/20</span>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mood" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-manrope">Daily Mood Trends</CardTitle>
                <CardDescription>Your mood patterns over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={mockMoodData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis domain={[1, 10]} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="mood"
                      stroke="#0891b2"
                      strokeWidth={3}
                      dot={{ fill: "#0891b2", strokeWidth: 2, r: 6 }}
                      name="Mood Score"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">9</div>
                  <div className="text-sm text-muted-foreground">Highest Mood</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">5</div>
                  <div className="text-sm text-muted-foreground">Lowest Mood</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">+2.1</div>
                  <div className="text-sm text-muted-foreground">Weekly Improvement</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activities" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-manrope">Activity Completion</CardTitle>
                <CardDescription>Your wellness activity engagement over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={mockMoodData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="activities" fill="#10b981" name="Activities Completed" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">8</div>
                  <div className="text-sm text-muted-foreground">Breathing Exercises</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">5</div>
                  <div className="text-sm text-muted-foreground">Meditation Sessions</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">12</div>
                  <div className="text-sm text-muted-foreground">Journal Entries</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600">6</div>
                  <div className="text-sm text-muted-foreground">Exercise Sessions</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {userAchievements.map((achievement) => {
                const Icon = achievement.icon
                return (
                  <Card key={achievement.id} className="border-border/50">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="font-manrope text-lg">{achievement.title}</CardTitle>
                          <Badge variant="outline" className={getAchievementColor(achievement.category)}>
                            {achievement.category}
                          </Badge>
                        </div>
                        <Star className="w-5 h-5 text-yellow-500 fill-current" />
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="mb-3">{achievement.description}</CardDescription>
                      <p className="text-xs text-muted-foreground">
                        Unlocked {achievement.unlockedAt.toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Achievement Progress */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-manrope">Achievement Progress</CardTitle>
                <CardDescription>Your progress towards unlocking new achievements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Chat Master (50 conversations)</span>
                    <span>35/50</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Mood Tracker (30 entries)</span>
                    <span>21/30</span>
                  </div>
                  <Progress value={70} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Wellness Warrior (100 activities)</span>
                    <span>67/100</span>
                  </div>
                  <Progress value={67} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

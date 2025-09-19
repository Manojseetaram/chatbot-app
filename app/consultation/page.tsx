"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Video, MessageCircle, Star, Heart, Stethoscope } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Mock doctor data
const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Clinical Psychologist",
    rating: 4.9,
    experience: "12 years",
    image: "/professional-female-doctor.png",
    availability: "Available today",
    price: "$120/session",
    bio: "Specializes in anxiety, depression, and cognitive behavioral therapy. Licensed clinical psychologist with extensive experience in mental health counseling.",
    nextSlot: "2:00 PM - 3:00 PM",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Psychiatrist",
    rating: 4.8,
    experience: "15 years",
    image: "/professional-male-doctor.png",
    availability: "Available tomorrow",
    price: "$150/session",
    bio: "Board-certified psychiatrist specializing in mood disorders, ADHD, and medication management. Combines therapy with psychiatric care.",
    nextSlot: "10:00 AM - 11:00 AM",
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialty: "Therapist",
    rating: 4.9,
    experience: "8 years",
    image: "/professional-female-therapist.png",
    availability: "Available today",
    price: "$100/session",
    bio: "Licensed marriage and family therapist with expertise in relationship counseling, trauma therapy, and mindfulness-based interventions.",
    nextSlot: "4:00 PM - 5:00 PM",
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialty: "Behavioral Therapist",
    rating: 4.7,
    experience: "10 years",
    image: "/male-therapist.png",
    availability: "Available this week",
    price: "$110/session",
    bio: "Specializes in behavioral therapy, addiction counseling, and stress management. Uses evidence-based approaches for lasting change.",
    nextSlot: "Tomorrow 9:00 AM",
  },
]

export default function ConsultationPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null)
  const [bookingStep, setBookingStep] = useState<"browse" | "book" | "confirm">("browse")
  const [bookingData, setBookingData] = useState({
    date: "",
    time: "",
    concern: "",
    notes: "",
  })
  const { toast } = useToast()

  const handleBooking = (doctorId: number) => {
    setSelectedDoctor(doctorId)
    setBookingStep("book")
  }

  const handleConfirmBooking = () => {
    if (!bookingData.date || !bookingData.time || !bookingData.concern) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setBookingStep("confirm")
    toast({
      title: "Consultation booked!",
      description: "You'll receive a confirmation email shortly.",
    })
  }

  const selectedDoctorData = doctors.find((d) => d.id === selectedDoctor)

  if (bookingStep === "confirm") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          <Card className="border-border/50 shadow-lg">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl font-manrope text-green-700">Booking Confirmed!</CardTitle>
              <CardDescription>Your consultation has been successfully scheduled</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">Consultation Details</h3>
                <div className="space-y-2 text-sm text-green-700">
                  <p>
                    <strong>Doctor:</strong> {selectedDoctorData?.name}
                  </p>
                  <p>
                    <strong>Date:</strong> {bookingData.date}
                  </p>
                  <p>
                    <strong>Time:</strong> {bookingData.time}
                  </p>
                  <p>
                    <strong>Concern:</strong> {bookingData.concern}
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Button onClick={() => setBookingStep("browse")} className="flex-1">
                  Book Another Session
                </Button>
                <Button variant="outline" onClick={() => (window.location.href = "/dashboard")} className="flex-1">
                  Back to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (bookingStep === "book" && selectedDoctorData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          <Card className="border-border/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-manrope">Book Consultation</CardTitle>
              <CardDescription>Schedule your session with {selectedDoctorData.name}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={selectedDoctorData.image || "/placeholder.svg"} alt={selectedDoctorData.name} />
                  <AvatarFallback>
                    {selectedDoctorData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{selectedDoctorData.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedDoctorData.specialty}</p>
                  <p className="text-sm font-medium text-primary">{selectedDoctorData.price}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData((prev) => ({ ...prev, date: e.target.value }))}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Preferred Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={bookingData.time}
                    onChange={(e) => setBookingData((prev) => ({ ...prev, time: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="concern">Primary Concern *</Label>
                <select
                  id="concern"
                  className="w-full p-2 border border-input rounded-md bg-background"
                  value={bookingData.concern}
                  onChange={(e) => setBookingData((prev) => ({ ...prev, concern: e.target.value }))}
                >
                  <option value="">Select your primary concern</option>
                  <option value="anxiety">Anxiety & Stress</option>
                  <option value="depression">Depression & Mood</option>
                  <option value="relationships">Relationship Issues</option>
                  <option value="trauma">Trauma & PTSD</option>
                  <option value="addiction">Addiction & Substance Use</option>
                  <option value="sleep">Sleep Disorders</option>
                  <option value="eating">Eating Disorders</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any additional information you'd like to share..."
                  value={bookingData.notes}
                  onChange={(e) => setBookingData((prev) => ({ ...prev, notes: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setBookingStep("browse")} className="flex-1">
                  Back
                </Button>
                <Button onClick={handleConfirmBooking} className="flex-1">
                  Confirm Booking
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-50 p-4">
      <div className="max-w-6xl mx-auto pt-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-manrope text-slate-800 mb-4">Professional Consultation</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Connect with licensed mental health professionals for personalized care and support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className="border-border/50 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={doctor.image || "/placeholder.svg"} alt={doctor.name} />
                    <AvatarFallback>
                      {doctor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-xl font-manrope">{doctor.name}</CardTitle>
                    <CardDescription className="text-base">{doctor.specialty}</CardDescription>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{doctor.rating}</span>
                      </div>
                      <Badge variant="secondary">{doctor.experience}</Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground leading-relaxed">{doctor.bio}</p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{doctor.availability}</span>
                  </div>
                  <div className="font-semibold text-primary">{doctor.price}</div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Next available: {doctor.nextSlot}</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button onClick={() => handleBooking(doctor.id)} className="flex-1">
                    <Video className="w-4 h-4 mr-2" />
                    Book Session
                  </Button>
                  <Button variant="outline" size="icon">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="border-border/50 shadow-lg max-w-2xl mx-auto">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Stethoscope className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-xl font-manrope">Need Emergency Support?</CardTitle>
              <CardDescription>
                If you're experiencing a mental health crisis, please reach out immediately
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="destructive" onClick={() => (window.location.href = "/crisis")}>
                  Crisis Support
                </Button>
                <Button variant="outline">Call 988 (Suicide & Crisis Lifeline)</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

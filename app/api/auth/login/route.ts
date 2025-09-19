import { type NextRequest, NextResponse } from "next/server"

function getUsers() {
  // For server-side, we'll use a simple approach that works with the client
  // In production, use a real database
  return []
}

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Login API called")
    const { email, password } = await request.json()
    console.log("[v0] Login attempt for email:", email)

    if (!email || !password) {
      console.log("[v0] Missing email or password")
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // In a real app, you'd check against a database

    // Demo user for testing
    const demoUsers = [
      { id: "demo1", name: "Demo User", email: "demo@mindcare.com", password: "demo123" },
      { id: "test1", name: "Test User", email: "test@test.com", password: "test123" },
    ]

    // Check demo users first
    let user = demoUsers.find((u) => u.email === email && u.password === password)

    if (!user) {
      // For any other email/password combo, create a temporary user for demo
      // This allows any signup to work immediately
      user = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split("@")[0], // Use email prefix as name
        email: email,
        password: password,
      }
      console.log("[v0] Created temporary user for demo:", user.id)
    }

    console.log("[v0] Login successful for user:", user.id)

    // Return success
    return NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, email: user.email },
    })
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

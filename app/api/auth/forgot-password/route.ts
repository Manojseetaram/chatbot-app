import { type NextRequest, NextResponse } from "next/server"

// Mock user storage (same as other auth routes - in production use database)
const users: Array<{ id: string; name: string; email: string; password: string }> = []

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    // Check if user exists
    const user = users.find((u) => u.email === email)

    if (!user) {
      // For security, don't reveal if email exists or not
      return NextResponse.json({
        success: true,
        message: "If an account with that email exists, we have sent a password reset link.",
      })
    }

    // In production, generate a secure reset token and send email
    // For now, just simulate success
    console.log(`Password reset requested for: ${email}`)

    return NextResponse.json({
      success: true,
      message: "Password reset email sent successfully.",
    })
  } catch (error) {
    console.error("Forgot password error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

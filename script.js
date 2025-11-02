// Import Supabase client
import { createClient } from "https://esm.sh/@supabase/supabase-js"

// Supabase Configuration - Get from environment variables
// You need to set these in the "Vars" section of the chat sidebar
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://project-ref.supabase.co"
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "your-anon-key"

console.log("[v0] Initializing Supabase with URL:", SUPABASE_URL ? "✓ Set" : "✗ Missing")

// Initialize Supabase client
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Contact Form Submission
const contactForm = document.getElementById("contactForm")
const formMessage = document.getElementById("formMessage")

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  // Get form data
  const name = document.getElementById("name").value.trim()
  const email = document.getElementById("email").value.trim()
  const phone = document.getElementById("phone").value.trim()
  const subject = document.getElementById("subject").value.trim()
  const message = document.getElementById("message").value.trim()

  // Validate form
  if (!name || !email || !message) {
    showMessage("Please fill in all required fields", "error")
    return
  }

  // Disable submit button
  const submitBtn = contactForm.querySelector(".submit-btn")
  submitBtn.disabled = true
  submitBtn.textContent = "Sending..."

  try {
    // Send data to Supabase
    const { data, error } = await supabaseClient.from("messages").insert([
      {
        name: name,
        email: email,
        message: message,
      },
    ])

    if (error) {
      throw error
    }

    // Success
    showMessage("Message sent successfully! We will get back to you soon.", "success")
    contactForm.reset()
  } catch (error) {
    console.error("[v0] Error sending message:", error)
    showMessage("Error sending message. Please try again later.", "error")
  } finally {
    // Re-enable submit button
    submitBtn.disabled = false
    submitBtn.textContent = "Send Message"
  }
})

// Function to show form messages
function showMessage(text, type) {
  formMessage.textContent = text
  formMessage.className = `form-message ${type}`

  // Auto-hide message after 5 seconds
  setTimeout(() => {
    formMessage.className = "form-message"
  }, 5000)
}

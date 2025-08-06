document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("password")
  const strengthMsg = document.getElementById("strengthMsg")

  input.addEventListener("input", () => {
    const password = input.value

    if (!password) {
      strengthMsg.textContent = ""
      return
    }

    const strength = getPasswordStrength(password)
    strengthMsg.textContent = strength.message
    strengthMsg.style.color = strength.color
  })
})

function getPasswordStrength(password) {
  const strongRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{14,}$/
  const mediumRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/

  if (strongRegex.test(password)) {
    return { message: "Strong password", color: "green" }
  } else if (mediumRegex.test(password)) {
    return { message: "Good password", color: "#90EE90" }
  } else {
    return { message: "Bad password", color: "red" }
  }
}

async function registerUser(event) {
  event.preventDefault()
  const errorP = document.getElementById("error")

  errorP.textContent = ""

  const formData = document.getElementById("registerForm")
  const username = formData.username.value.trim()
  const password = formData.password.value.trim()
  const confirmPassword = formData.confirmPassword.value.trim()
  const email = formData.email.value.trim()
  const firstName = formData.firstName.value.trim()
  const lastName = formData.lastName.value.trim()

  const userData = { username, password, email, firstName, lastName }
  const submitBtn = document.querySelector("button[type='submit']")

  submitBtn.disabled = true
  submitBtn.textContent = "Registering..."

  if (!username || !password || !confirmPassword || !email || !firstName || !lastName) {
    errorP.textContent = "All fields are required for registration"
    submitBtn.disabled = false
    submitBtn.textContent = "Register"
    return
  }

  if (password !== confirmPassword) {
    errorP.textContent = "Both password and new password should match"
    submitBtn.disabled = false
    return
  }

  try {
    const response = await fetch("http://localhost:8080/auth/register", {
      method: "POST",
      headers: {
        'Content-Type': "application/json"
      },
      body: JSON.stringify(userData)
    })

    if (response.ok) {
      alert("Registration succesful! Redirecting you to login page")
      window.location.href = "login.html"
      return
    } else if (response.status === 409) {
      errorP.textContent = "User already exists with your mail or username"
    } else if (response.status === 400) {
      errorP.textContent = "Check if all details columns match the conditions"
    } else {
      const errorText = await response.text()
      errorP.textContent = "Unexpected error: " + errorText
    }
  } catch (error) {
    errorP.textContent = "Server not reachable at the moment. Please try again later!"
    console.error("NetworkError: " + error)
  }

  submitBtn.disabled = false
  submitBtn.textContent = "Register"

}



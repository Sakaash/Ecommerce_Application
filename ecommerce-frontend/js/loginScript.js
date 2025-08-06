async function loginUser(event) {
    event.preventDefault()

    const formData = document.getElementById("loginForm")
    const username = formData.username.value.trim()
    const password = formData.password.value.trim()

    const loginBody = { username, password }
    const errorP = document.getElementById("error")

    try {
        const response = await fetch("http://localhost:8080/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": 'application/json'
            },
            body: JSON.stringify(loginBody)
        })

        if (response.ok) {
            const data = await response.json()
            localStorage.setItem("jwt", data.jwt)  
            alert("Login successful")
            window.location.href = "product.html"
        } else if (response.status === 403) {
            const data = await response.json()
            if (data.failureReason === "USER_NOT_VERIFIED_EMAIL_RESENT") {
                errorP.textContent = "User not verified. A new verification email has been sent to you"
            } else if (data.failureReason === "USER_NOT_VERIFIED") {
                errorP.textContent = "User not verified. Verify using the email that has been already sent to you"
            } else {
                errorP.textContent = "Bad login credentials"
            }
        } else if (response.status === 500) {
            errorP.textContent = "Server down"
            console.log("Email server down")
        } else if (response.status === 400) {
            errorP.textContent = "Bad login credentials"
        } else {
            const errorText = await response.text()
            errorP.textContent = "Unexpected error: " + errorText
        }
    } catch (error) {
        errorP.textContent = "Server not reachable at the moment. Please try again later"
        console.error("Network error: " + error)
    }
}
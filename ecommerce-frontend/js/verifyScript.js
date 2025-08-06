document.addEventListener("DOMContentLoaded", () => {
    verify()
})

async function verify() {
    const message = document.getElementById("message")
    message.textContent = "Verifying"
    const params = new URLSearchParams(window.location.search)
    const jwt = params.get("token")

    try {
        const response = await fetch("http://localhost:8080/auth/verify?token=" + jwt, {
            method: "POST",
        })

        if (response.ok) {
            message.textContent = "Verification success"
            setTimeout(() => { window.location.href = "login.html" }, 3000)
        } else if (response.status === 409) {
            message.textContent = "Expired verification link! Try logging in again to receive link";
        } else {
            message.textContent = "Verification failed"
        }
    } catch (error) {
        message.textContent = "Something went wrong in the server"
        console.error("Network error: " + error)
    }
}
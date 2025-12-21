const sign_in_btn = document.querySelector("#sign-in-btn")
const sign_up_btn = document.querySelector("#sign-up-btn")
const container = document.querySelector(".container")

// Switch to Sign Up mode
sign_up_btn.addEventListener("click", () => {
    container.classList.add("sign-up-mode")
})

// Switch to Sign In mode
sign_in_btn.addEventListener("click", () => {
    container.classList.remove("sign-up-mode")
})

// Handle Sign In form submission
function handleSignIn(event) {
    event.preventDefault()

    const email = document.getElementById("signin-email").value
    const password = document.getElementById("signin-password").value

    // Simulate sign in (replace with actual authentication logic)
    console.log("Sign In Attempt:", { email, password })

    // Show success message
    showMessage("Sign in successful! Welcome back!", "success")

    // Reset form
    event.target.reset()

    return false
}

// Handle Sign Up form submission
function handleSignUp(event) {
    event.preventDefault()

    const username = document.getElementById("signup-username").value
    const email = document.getElementById("signup-email").value
    const password = document.getElementById("signup-password").value

    // Validate password strength
    if (password.length < 6) {
        showMessage("Password must be at least 6 characters long!", "error")
        return false
    }

    // Simulate sign up (replace with actual registration logic)
    console.log("Sign Up Attempt:", { username, email, password })

    // Show success message
    showMessage("Account created successfully! Welcome aboard!", "success")

    // Reset form and switch to sign in
    event.target.reset()
    setTimeout(() => {
        container.classList.remove("sign-up-mode")
    }, 2000)

    return false
}

// Show message function
function showMessage(message, type) {
    // Create message element
    const messageDiv = document.createElement("div")
    messageDiv.textContent = message
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        background: ${type === "success" ? "#10b981" : "#ef4444"};
        color: white;
        font-weight: 600;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `

    // Add animation
    const style = document.createElement("style")
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `
    document.head.appendChild(style)

    // Add to body
    document.body.appendChild(messageDiv)

    // Remove after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = "slideIn 0.3s ease-out reverse"
        setTimeout(() => {
            document.body.removeChild(messageDiv)
        }, 300)
    }, 3000)
}

// Add smooth scrolling and entrance animations
window.addEventListener("load", () => {
    document.querySelector(".container").style.animation = "fadeInScale 0.6s ease-out"

    const style = document.createElement("style")
    style.textContent = `
        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.9);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
    `
    document.head.appendChild(style)
})

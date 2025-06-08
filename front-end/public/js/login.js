document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm")
    form.addEventListener("submit", async (e) => {
        e.preventDefault()
        const email = form.email.value
        const password = form.password.value

        const res = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })

        });
        if (res.ok) {
            const data = await res.json();
            document.cookie = `token=${data.token}; path=/`
            window.location.href = "/dashboard"
        } else {
            const { message } = await res.json()
            const errorDiv = document.getElementById("error")
            errorDiv.innerText = message || "Login failed";
            errorDiv.style.display = "block";
        }
    })
})
const API_URL = 'http://localhost:5000/api/auth/login';

async function testLogin() {
    console.log("Attempting login with admin/admin123...");
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: "admin", password: "admin123" })
        });

        if (response.ok) {
            const data = await response.json();
            console.log("Login SUCCESS!");
            console.log("Token:", data.token ? "Present" : "Missing");
            console.log("User:", data.user);
        } else {
            console.log("Login FAILED. Status:", response.status);
            const err = await response.json();
            console.log("Error:", err);
        }
    } catch (e) {
        console.error("Request failed:", e.message);
    }
}

testLogin();

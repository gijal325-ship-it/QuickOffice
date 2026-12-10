import "./styles/dashboard.css";

const app = document.getElementById("dashboard");

if (!app) {
    throw new Error("Dashboard container not found");
}

app.innerHTML = `
    <main class="office-app">
        <header class="app-header">
            <h1>QuickOffice</h1>
            <p>Professional Office Suite</p>
        </header>

        <section class="dashboard-content">
            <h2>Welcome to QuickOffice</h2>
            <p>Your professional workspace starts here.</p>
        </section>
    </main>
`;

console.log("QuickOffice Dashboard Initialized");

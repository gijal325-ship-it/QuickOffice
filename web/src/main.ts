
import "./styles/dashboard.css";

const app = document.getElementById("dashboard");

if (!app) {
    throw new Error("Dashboard container not found");
}

app.innerHTML = `
<div class="office-app">

    <aside class="sidebar">
        <div class="brand">
            <span class="brand-icon">▦</span>
            <span>QuickOffice</span>
        </div>

        <nav class="sidebar-nav">
            <a class="nav-item active" href="#">
                <span>⌂</span> Home
            </a>
            <a class="nav-item" href="#">
                <span>▤</span> My Documents
            </a>
            <a class="nav-item" href="#">
                <span>◷</span> Recent
            </a>
            <a class="nav-item" href="#">
                <span>☆</span> Favorites
            </a>

            <div class="nav-divider"></div>

            <p class="nav-heading">APPLICATIONS</p>

            <a class="nav-item" href="#">
                <span class="word-icon">W</span> Word
            </a>
            <a class="nav-item" href="#">
                <span class="excel-icon">X</span> Excel
            </a>
            <a class="nav-item" href="#">
                <span class="power-icon">P</span> PowerPoint
            </a>
            <a class="nav-item" href="#">
                <span class="pdf-icon">P</span> PDF Tools
            </a>
        </nav>

        <div class="sidebar-bottom">
            <a class="nav-item" href="#">
                <span>⚙</span> Settings
            </a>
        </div>
    </aside>

    <main class="main-area">

        <header class="topbar">
            <div class="search-box">
                <span>⌕</span>
                <input
                    type="search"
                    placeholder="Search documents..."
                >
            </div>

            <div class="profile">
                <span class="notification">♧</span>
                <span class="avatar">Q</span>
            </div>
        </header>

        <section class="dashboard-content">

            <div class="welcome-section">
                <div>
                    <p class="eyebrow">YOUR WORKSPACE</p>
                    <h1>Welcome to QuickOffice</h1>
                    <p>Create, edit and manage your documents.</p>
                </div>
            </div>

            <section class="create-section">
                <div class="section-heading">
                    <h2>Create New</h2>
                    <span>Start working on something new</span>
                </div>

                <div class="app-grid">

                    <button class="app-card word-card">
                        <span class="app-logo">W</span>
                        <strong>Word</strong>
                        <small>Create a document</small>
                    </button>

                    <button class="app-card excel-card">
                        <span class="app-logo">X</span>
                        <strong>Excel</strong>
                        <small>Create a spreadsheet</small>
                    </button>

                    <button class="app-card power-card">
                        <span class="app-logo">P</span>
                        <strong>PowerPoint</strong>
                        <small>Create a presentation</small>
                    </button>

                    <button class="app-card pdf-card">
                        <span class="app-logo">PDF</span>
                        <strong>PDF Tools</strong>
                        <small>Read and manage PDF</small>
                    </button>

                </div>
            </section>

            <section class="recent-section">
                <div class="section-heading">
                    <h2>Recent Documents</h2>
                    <a href="#">View all →</a>
                </div>

                <div class="empty-state">
                    <span class="empty-icon">▤</span>
                    <h3>No recent documents</h3>
                    <p>Your recently opened files will appear here.</p>
                </div>
            </section>

        </section>
    </main>

</div>
`;

console.log("QuickOffice Dashboard Loaded");
// =====================================
// QUICKOFFICE - DASHBOARD INTERACTIONS
// =====================================

// NOTIFICATION SYSTEM

function showNotification(message: string) {
    let notification = document.getElementById("app-notification");

    if (!notification) {
        notification = document.createElement("div");
        notification.id = "app-notification";
        notification.className = "app-notification";
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.classList.add("show");

    window.setTimeout(() => {
        notification?.classList.remove("show");
    }, 2500);
}

// SIDEBAR NAVIGATION

const navigationItems =
    document.querySelectorAll<HTMLAnchorElement>(".nav-item");

navigationItems.forEach((item) => {
    item.addEventListener("click", (event) => {
        event.preventDefault();

        navigationItems.forEach((nav) => {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        const menuName = item.textContent?.trim() || "Menu";

        showNotification(menuName + " selected");
    });
});

// OFFICE APPLICATION BUTTONS

const applicationCards =
    document.querySelectorAll<HTMLButtonElement>(".app-card");

applicationCards.forEach((card) => {
    card.addEventListener("click", () => {
        const application =
            card.querySelector("strong")?.textContent || "Application";

        showNotification(
            application + " module will be available soon"
        );
    });
});

// SEARCH APPLICATIONS

const searchInput =
    document.querySelector<HTMLInputElement>(
        ".search-box input"
    );

searchInput?.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();

    applicationCards.forEach((card) => {
        const name =
            card.querySelector("strong")?.textContent?.toLowerCase() || "";

        card.style.display = name.includes(keyword) ? "flex" : "none";
    });
});

console.log("QuickOffice Interactions Initialized");

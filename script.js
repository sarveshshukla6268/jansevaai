
// =====================================
// JANSEVA AI - JAVASCRIPT
// Intelligent Grievance Analytics
// =====================================

// Demo Data
const complaints = [
    {
        id: "CMP001",
        department: "Water Supply",
        district: "Bhopal",
        issue: "Water Leakage",
        status: "Pending",
        priority: "High"
    },
    {
        id: "CMP002",
        department: "Electricity",
        district: "Indore",
        issue: "Power Cut",
        status: "Resolved",
        priority: "Medium"
    },
    {
        id: "CMP003",
        department: "Municipal",
        district: "Rewa",
        issue: "Garbage Collection",
        status: "Pending",
        priority: "High"
    },
    {
        id: "CMP004",
        department: "Water Supply",
        district: "Satna",
        issue: "Low Water Pressure",
        status: "In Progress",
        priority: "Medium"
    },
    {
        id: "CMP005",
        department: "Health",
        district: "Bhopal",
        issue: "Hospital Service",
        status: "Resolved",
        priority: "Low"
    }
];

// Water Body Demo Data
const waterBodies = [
    {
        name: "Upper Lake",
        location: "Bhopal",
        issue: "Water Pollution Reports",
        complaints: 28,
        status: "Critical"
    },
    {
        name: "Bada Talab",
        location: "Rewa",
        issue: "Garbage Dumping",
        complaints: 16,
        status: "Warning"
    },
    {
        name: "Yashwant Sagar",
        location: "Indore",
        issue: "Water Quality Concern",
        complaints: 12,
        status: "Warning"
    },
    {
        name: "Local Pond",
        location: "Satna",
        issue: "Drainage Overflow",
        complaints: 5,
        status: "Normal"
    }
];

// Main Dashboard
const root = document.getElementById("root");

if (root) {
    renderDashboard();
}

function renderDashboard() {
    root.innerHTML = `
        <div class="app-container">

            <!-- SIDEBAR -->
            <aside class="sidebar">

                <div class="logo">
                    <div class="logo-icon">🏛️</div>
                    <div class="logo-text">
                        <h2>JanSeva AI</h2>
                        <p>MADHYA PRADESH</p>
                    </div>
                </div>

                <p class="menu-title">MAIN MENU</p>

                <nav class="nav-menu">
                    <a href="#" class="active" data-page="overview">
                        <span class="nav-icon">📊</span>
                        <span class="nav-text">Dashboard</span>
                    </a>

                    <a href="#" data-page="complaints">
                        <span class="nav-icon">📩</span>
                        <span class="nav-text">Complaints</span>
                    </a>

                    <a href="#" data-page="rootcause">
                        <span class="nav-icon">🧠</span>
                        <span class="nav-text">Root Cause AI</span>
                    </a>

                    <a href="#" data-page="geography">
                        <span class="nav-icon">📍</span>
                        <span class="nav-text">Geographic Insights</span>
                    </a>

                    <a href="#" data-page="water">
                        <span class="nav-icon">💧</span>
                        <span class="nav-text">Water Body Dashboard</span>
                    </a>

                    <a href="#" data-page="departments">
                        <span class="nav-icon">🏢</span>
                        <span class="nav-text">Departments</span>
                    </a>

                    <a href="#" data-page="interventions">
                        <span class="nav-icon">✅</span>
                        <span class="nav-text">Interventions</span>
                    </a>

                    <a href="#" data-page="reports">
                        <span class="nav-icon">📄</span>
                        <span class="nav-text">Reports</span>
                    </a>
                </nav>

                <p class="menu-title">SYSTEM</p>

                <nav class="nav-menu">
                    <a href="#" data-page="settings">
                        <span class="nav-icon">⚙️</span>
                        <span class="nav-text">Settings</span>
                    </a>
                </nav>

            </aside>

            <!-- MAIN CONTENT -->
            <main class="main-content">

                <header class="topbar">

                    <div class="page-heading">
                        <h1 id="page-title">Dashboard Overview</h1>
                        <p>Intelligent Governance & Grievance Analytics Platform</p>
                    </div>

                    <div class="header-right">
                        <div class="search-box">
                            🔍
                            <input type="text" id="global-search"
                            placeholder="Search...">
                        </div>

                        <div class="notification">🔔</div>

                        <div class="profile">
                            <div class="profile-avatar">AD</div>
                            <div>
                                <strong>Admin</strong>
                                <p style="font-size:10px;color:#718096">
                                    Administrator
                                </p>
                            </div>
                        </div>
                    </div>

                </header>

                <section id="page-content"></section>

                <footer class="footer">
                    JanSeva AI | Government of Madhya Pradesh
                    <br><br>
                    Demo dashboard with synthetic data.
                    Not an official government portal.
                </footer>

            </main>
        </div>
    `;

    showPage("overview");
    setupNavigation();
}

// Navigation System
function setupNavigation() {
    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", function(event) {
            event.preventDefault();

            document.querySelectorAll(".nav-menu a")
                .forEach(item => item.classList.remove("active"));

            this.classList.add("active");

            const page = this.dataset.page;
            showPage(page);
        });

    });
}

// Page Controller
function showPage(page) {

    const content = document.getElementById("page-content");
    const title = document.getElementById("page-title");

    const pages = {
        overview: "Dashboard Overview",
        complaints: "Grievance Management",
        rootcause: "AI Root Cause Intelligence",
        geography: "Geographic Insights",
        water: "Water Body Dashboard",
        departments: "Department Analytics",
        interventions: "Preventive Interventions",
        reports: "Reports & Analytics",
        settings: "System Settings"
    };

    title.textContent = pages[page] || "JanSeva AI";

    switch(page) {

        case "overview":
            content.innerHTML = overviewPage();
            break;

        case "complaints":
            content.innerHTML = complaintsPage();
            break;

        case "rootcause":
            content.innerHTML = rootCausePage();
            break;

        case "geography":
            content.innerHTML = geographyPage();
            break;

        case "water":
            content.innerHTML = waterPage();
            break;

        case "departments":
            content.innerHTML = departmentPage();
            break;

        case "interventions":
            content.innerHTML = interventionPage();
            break;

        case "reports":
            content.innerHTML = reportsPage();
            break;

        case "settings":
            content.innerHTML = settingsPage();
            break;

        default:
            content.innerHTML = overviewPage();
    }

    setupPageActions();
}

// Dashboard Overview
function overviewPage() {

    return `
        <div class="stats-grid">

            <div class="stat-card">
                <div class="stat-top">
                    <span>Total Grievances</span>
                    <div class="stat-icon blue-bg">📩</div>
                </div>
                <h2>24,580</h2>
                <p>Total registered complaints</p>
                <div class="stat-change">↑ 12% this month</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span>Resolved Cases</span>
                    <div class="stat-icon green-bg">✅</div>
                </div>
                <h2>18,420</h2>
                <p>Successfully resolved cases</p>
                <div class="stat-change">↑ 8% this month</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span>Pending Cases</span>
                    <div class="stat-icon orange-bg">⏳</div>
                </div>
                <h2>4,820</h2>
                <p>Cases awaiting action</p>
                <div class="stat-change">Needs attention</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span>Critical Alerts</span>
                    <div class="stat-icon red-bg">🚨</div>
                </div>
                <h2>142</h2>
                <p>High priority issues</p>
                <div class="stat-change">Requires monitoring</div>
            </div>

        </div>

        <div class="dashboard-grid">

            <div class="panel">
                <div class="panel-header">
                    <div>
                        <h3>Grievance Analytics</h3>
                        <p>Monthly complaint overview</p>
                    </div>
                </div>

                <div class="chart-container">
                    <div id="grievance-chart"></div>
                </div>
            </div>

            <div class="panel">
                <div class="panel-header">
                    <div>
                        <h3>Priority Distribution</h3>
                        <p>Complaints by priority</p>
                    </div>
                </div>

                <div style="padding:20px 0">
                    ${progressBar("High Priority", 35, "#dc5252")}
                    ${progressBar("Medium Priority", 45, "#e99526")}
                    ${progressBar("Low Priority", 20, "#15966b")}
                </div>
            </div>

        </div>

        <div class="panel">
            <div class="panel-header">
                <div>
                    <h3>Recent Grievances</h3>
                    <p>Latest registered complaints</p>
                </div>

                <button class="btn btn-light"
                onclick="navigateTo('complaints')">
                    View All
                </button>
            </div>

            ${complaintTable(complaints.slice(0,4))}
        </div>

        <div class="water-dashboard">
            <div class="panel-header">
                <div>
                    <h3>💧 Water Body Monitoring</h3>
                    <p>Local water body problem monitoring</p>
                </div>

                <button class="btn"
                onclick="navigateTo('water')">
                    Open Dashboard
                </button>
            </div>

            <div class="water-grid">
                ${waterBodies.slice(0,3).map(waterCard).join("")}
            </div>
        </div>
    `;
}

// Progress Bar
function progressBar(label, value, color) {

    return `
        <div style="margin-bottom:22px">
            <div style="display:flex;justify-content:space-between;
            margin-bottom:8px;font-size:12px">
                <strong>${label}</strong>
                <span>${value}%</span>
            </div>

            <div style="height:9px;background:#edf1f7;
            border-radius:10px;overflow:hidden">

                <div style="height:100%;width:${value}%;
                background:${color};border-radius:10px">
                </div>

            </div>
        </div>
    `;
}

// Complaint Table
function complaintTable(data) {

    return `
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Department</th>
                        <th>District</th>
                        <th>Issue</th>
                        <th>Status</th>
                        <th>Priority</th>
                    </tr>
                </thead>

                <tbody>
                    ${data.map(item => `
                        <tr>
                            <td>${item.id}</td>
                            <td>${item.department}</td>
                            <td>${item.district}</td>
                            <td>${item.issue}</td>
                            <td>${statusBadge(item.status)}</td>
                            <td>${priorityBadge(item.priority)}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

// Status Badge
function statusBadge(status) {

    let className = "status-pending";

    if(status === "Resolved") className = "status-low";
    if(status === "In Progress") className = "status-medium";

    return `<span class="status ${className}">${status}</span>`;
}

function priorityBadge(priority) {

    let className = "status-low";

    if(priority === "High") className = "status-high";
    if(priority === "Medium") className = "status-medium";

    return `<span class="status ${className}">${priority}</span>`;
}

// Complaint Page
function complaintsPage() {

    return `
        <div class="panel">

            <div class="panel-header">
                <div>
                    <h3>All Grievances</h3>
                    <p>Search and filter complaint records</p>
                </div>
            </div>

            <div class="filter-row">
                <input type="text" id="complaint-search"
                placeholder="Search complaint...">

                <select id="district-filter">
                    <option value="">All Districts</option>
                    <option>Bhopal</option>
                    <option>Indore</option>
                    <option>Rewa</option>
                    <option>Satna</option>
                </select>

                <select id="status-filter">
                    <option value="">All Status</option>
                    <option>Pending</option>
                    <option>Resolved</option>
                    <option>In Progress</option>
                </select>
            </div>

            <div id="complaint-results">
                ${complaintTable(complaints)}
            </div>

        </div>
    `;
}

// Root Cause AI Page
function rootCausePage() {

    return `
        <div class="dashboard-grid">

            <div class="panel">
                <h3>🧠 AI Root Cause Detection</h3>
                <p style="color:#718096;margin-top:10px;font-size:12px">
                    Demo analysis of recurring grievance patterns.
                </p>

                <div class="alert-box" style="margin-top:20px">
                    <h4>🚨 Repeated Water Supply Complaints</h4>
                    <p>
                        Multiple complaints in selected areas may indicate
                        pipeline leakage or inadequate water distribution.
                    </p>
                </div>

                <div class="alert-box">
                    <h4>⚠️ Garbage Collection Pattern</h4>
                    <p>
                        Repeated complaints may indicate irregular
                        collection schedules or insufficient vehicles.
                    </p>
                </div>

                <div class="alert-box">
                    <h4>⚡ Electricity Complaint Pattern</h4>
                    <p>
                        Repeated power outage reports may require
                        transformer and network inspection.
                    </p>
                </div>
            </div>

            <div class="panel">
                <h3>AI Recommendations</h3>
                <br>
                ${progressBar("Water Supply Issues", 85, "#dc5252")}
                ${progressBar("Sanitation Issues", 65, "#e99526")}
                ${progressBar("Electricity Issues", 40, "#1764d8")}
            </div>

        </div>
    `;
}

// Geographic Insights
function geographyPage() {

    return `
        <div class="panel">

            <h3>📍 District-wise Grievance Insights</h3>
            <p style="color:#718096;font-size:12px;margin:8px 0 20px">
                Sample complaint distribution across districts.
            </p>

            ${progressBar("Bhopal", 90, "#dc5252")}
            ${progressBar("Indore", 75, "#1764d8")}
            ${progressBar("Rewa", 55, "#e99526")}
            ${progressBar("Satna", 35, "#15966b")}

        </div>

        <div class="alert-box" style="margin-top:20px">
            <h4>Geographic Alert</h4>
            <p>
                Areas with repeated complaints should be inspected
                by the concerned department.
            </p>
        </div>
    `;
}

// Water Body Dashboard
function waterPage() {

    return `
        <div class="panel">

            <div class="panel-header">
                <div>
                    <h3>💧 Local Water Body Monitoring</h3>
                    <p>Monitor reported problems around ponds, lakes and rivers</p>
                </div>

                <button class="btn" onclick="exportWaterData()">
                    Export CSV
                </button>
            </div>

            <div class="stats-grid">

                <div class="stat-card">
                    <h2>${waterBodies.length}</h2>
                    <p>Water Bodies Tracked</p>
                </div>

                <div class="stat-card">
                    <h2>${waterBodies.reduce((sum,w) => sum+w.complaints,0)}</h2>
                    <p>Reported Issues</p>
                </div>

                <div class="stat-card">
                    <h2>${waterBodies.filter(w => w.status === "Critical").length}</h2>
                    <p>Critical Locations</p>
                </div>

                <div class="stat-card">
                    <h2>${waterBodies.filter(w => w.status === "Warning").length}</h2>
                    <p>Warning Locations</p>
                </div>

            </div>

            <div class="water-grid">
                ${waterBodies.map(waterCard).join("")}
            </div>

            <div class="alert-box" style="margin-top:20px">
                <h4>Important Monitoring Note</h4>
                <p>
                    These are sample citizen-reported issues.
                    They do not confirm actual water contamination.
                    Scientific water testing is required for confirmation.
                </p>
            </div>

        </div>
    `;
}

// Water Body Card
function waterCard(water) {

    let statusClass = "water-normal";

    if(water.status === "Critical") statusClass = "water-critical";
    if(water.status === "Warning") statusClass = "water-warning";

    return `
        <div class="water-card">

            <h3>💧 ${water.name}</h3>

            <p>📍 Location: ${water.location}</p>

            <p>⚠️ Issue: ${water.issue}</p>

            <p>📩 Reported Complaints: ${water.complaints}</p>

            <span class="water-status ${statusClass}">
                ${water.status}
            </span>

        </div>
    `;
}

// Department Page
function departmentPage() {

    return `
        <div class="panel">
            <h3>🏢 Department Performance</h3>
            <br>

            ${progressBar("Water Supply Department", 72, "#1764d8")}
            ${progressBar("Electricity Department", 85, "#15966b")}
            ${progressBar("Municipal Department", 58, "#e99526")}
            ${progressBar("Health Department", 90, "#15966b")}

        </div>
    `;
}

// Intervention Page
function interventionPage() {

    return `
        <div class="panel">

            <h3>Preventive Intervention Tracking</h3>

            <br>

            <div class="alert-box">
                <h4>Pipeline Inspection</h4>
                <p>Department: Water Supply</p>
                <p>Action: Inspect recurring leakage complaints.</p>
                <button class="btn btn-light"
                onclick="markCompleted(this)">
                    Mark Completed
                </button>
            </div>

            <div class="alert-box">
                <h4>Garbage Collection Review</h4>
                <p>Department: Municipal Corporation</p>
                <p>Action: Review collection schedule.</p>
                <button class="btn btn-light"
                onclick="markCompleted(this)">
                    Mark Completed
                </button>
            </div>

        </div>
    `;
}

// Mark Intervention Completed
function markCompleted(button) {
    button.textContent = "Completed ✓";
    button.disabled = true;
    button.style.background = "#15966b";
    button.style.color = "white";
}

// Reports Page
function reportsPage() {

    return `
        <div class="panel">

            <h3>📄 Reports & Analytics</h3>

            <p style="color:#718096;font-size:12px;margin:10px 0 20px">
                Download the available demo grievance records.
            </p>

            <button class="btn" onclick="exportComplaints()">
                Download Complaint CSV
            </button>

            <button class="btn btn-light"
            style="margin-left:10px"
            onclick="exportWaterData()">
                Download Water Body CSV
            </button>

        </div>
    `;
}

// Settings Page
function settingsPage() {

    return `
        <div class="panel">
            <h3>⚙️ System Settings</h3>

            <br>

            <p>Platform: JanSeva AI</p>
            <p style="margin-top:10px">Language: Hindi / English</p>
            <p style="margin-top:10px">User Role: Administrator</p>
            <p style="margin-top:10px">Data Type: Synthetic Demo Data</p>

        </div>
    `;
}

// Page Actions
function setupPageActions() {

    const search = document.getElementById("complaint-search");
    const district = document.getElementById("district-filter");
    const status = document.getElementById("status-filter");

    if(search) {
        search.addEventListener("input", filterComplaints);
        district.addEventListener("change", filterComplaints);
        status.addEventListener("change", filterComplaints);
    }

    const globalSearch = document.getElementById("global-search");

    if(globalSearch) {
        globalSearch.addEventListener("keydown", function(event) {
            if(event.key === "Enter") {
                navigateTo("complaints");
                setTimeout(() => {
                    const input = document.getElementById("complaint-search");
                    if(input) {
                        input.value = globalSearch.value;
                        filterComplaints();
                    }
                }, 0);
            }
        });
    }

    const chart = document.getElementById("grievance-chart");

    if(chart) {
        chart.innerHTML = `
            <div style="display:flex;align-items:end;gap:12px;
            height:210px;padding:15px 5px;border-bottom:1px solid #e5eaf2">

                ${[55,75,45,90,65,100,80].map((height,index) => `
                    <div style="flex:1;text-align:center;height:100%;
                    display:flex;flex-direction:column;justify-content:end">

                        <div style="background:#1764d8;
                        height:${height}%;border-radius:6px 6px 0 0;
                        min-height:10px">
                        </div>

                        <small style="font-size:10px;margin-top:8px">
                            ${["Jan","Feb","Mar","Apr","May","Jun","Jul"][index]}
                        </small>

                    </div>
                `).join("")}

            </div>
        `;
    }
}

// Complaint Filters
function filterComplaints() {

    const search = document.getElementById("complaint-search").value.toLowerCase();
    const district = document.getElementById("district-filter").value;
    const status = document.getElementById("status-filter").value;

    const filtered = complaints.filter(item => {

        const matchesSearch =
            item.id.toLowerCase().includes(search) ||
            item.issue.toLowerCase().includes(search) ||
            item.department.toLowerCase().includes(search);

        const matchesDistrict = !district || item.district === district;
        const matchesStatus = !status || item.status === status;

        return matchesSearch && matchesDistrict && matchesStatus;

    });

    document.getElementById("complaint-results").innerHTML =
        complaintTable(filtered);
}

// Navigate From Buttons
function navigateTo(page) {

    document.querySelectorAll(".nav-menu a")
        .forEach(item => item.classList.remove("active"));

    const selected = document.querySelector(
        `.nav-menu a[data-page="${page}"]`
    );

    if(selected) selected.classList.add("active");

    showPage(page);
}

// CSV Export
function downloadCSV(filename, rows) {

    const csv = rows.map(row =>
        row.map(value =>
            `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
    ).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();

    URL.revokeObjectURL(link.href);
}

// Export Complaints
function exportComplaints() {

    const rows = [
        ["ID","Department","District","Issue","Status","Priority"],
        ...complaints.map(item => [
            item.id,
            item.department,
            item.district,
            item.issue,
            item.status,
            item.priority
        ])
    ];

    downloadCSV("janseva-complaints.csv", rows);
}

// Export Water Body Data
function exportWaterData() {

    const rows = [
        ["Water Body","Location","Issue","Complaints","Status"],
        ...waterBodies.map(item => [
            item.name,
            item.location,
            item.issue,
            item.complaints,
            item.status
        ])
    ];

    downloadCSV("water-body-report.csv", rows);
}

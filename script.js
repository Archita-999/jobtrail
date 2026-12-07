// ---------- Data ----------
let applications = JSON.parse(localStorage.getItem("jobtrail_applications")) || [];

function saveApplications() {
    localStorage.setItem("jobtrail_applications", JSON.stringify(applications));
}

// ---------- Elements ----------
const form = document.getElementById("applicationForm");
const companyInput = document.getElementById("company");
const roleInput = document.getElementById("role");
const statusInput = document.getElementById("status");
const dateInput = document.getElementById("dateApplied");
const linkInput = document.getElementById("jobLink");
const notesInput = document.getElementById("notes");
const applicationList = document.getElementById("applicationList");

const statTotal = document.getElementById("statTotal");
const statApplied = document.getElementById("statApplied");
const statInterview = document.getElementById("statInterview");
const statOffer = document.getElementById("statOffer");

// ---------- Helpers ----------
function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function updateStats() {
    statTotal.textContent = applications.length;

    statApplied.textContent = applications.filter(function (app) {
        return app.status === "Applied";
    }).length;

    statInterview.textContent = applications.filter(function (app) {
        return app.status === "Interview";
    }).length;

    statOffer.textContent = applications.filter(function (app) {
        return app.status === "Offer";
    }).length;
}

// ---------- Render ----------
function renderApplications() {
    applicationList.innerHTML = "";
    updateStats();

    if (applications.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = "No applications yet. Add your first one above.";
        applicationList.appendChild(empty);
        return;
    }

    applications.forEach(function (app) {
        const card = document.createElement("article");
        card.className = "app-card";

        const main = document.createElement("div");
        main.className = "app-main";

        const company = document.createElement("h3");
        company.textContent = app.company;

        const role = document.createElement("p");
        role.className = "role";
        role.textContent = app.role;

        const meta = document.createElement("p");
        meta.className = "meta";
        if (app.dateApplied) {
            const label = app.status === "Saved" ? "Saved" : "Applied";
            meta.textContent = `${label} on ${formatDate(app.dateApplied)}`;
        } else {
            meta.textContent = "No date added";
        }

        main.appendChild(company);
        main.appendChild(role);
        main.appendChild(meta);

        if (app.notes) {
            const notes = document.createElement("p");
            notes.className = "notes";
            notes.textContent = app.notes;
            main.appendChild(notes);
        }

        if (app.jobLink && (app.jobLink.startsWith("https://") || app.jobLink.startsWith("http://"))) {
            const link = document.createElement("a");
            link.href = app.jobLink;
            link.textContent = "View job posting";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            main.appendChild(link);
        }

        const badge = document.createElement("span");
        badge.className = `badge badge-${app.status.toLowerCase()}`;
        badge.textContent = app.status;

        const actions = document.createElement("div");
        actions.className = "app-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-small btn-edit";
        editBtn.textContent = "Edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-small btn-delete";
        deleteBtn.textContent = "Delete";

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        card.appendChild(main);
        card.appendChild(badge);
        card.appendChild(actions);
        applicationList.appendChild(card);
    });
}

// ---------- Form ----------
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const company = companyInput.value.trim();
    const role = roleInput.value.trim();

    if (company === "" || role === "") {
        return;
    }

    const newApplication = {
        id: Date.now(),
        company: company,
        role: role,
        status: statusInput.value,
        dateApplied: dateInput.value,
        jobLink: linkInput.value.trim(),
        notes: notesInput.value.trim()
    };

    applications.unshift(newApplication);
    saveApplications();
    renderApplications();

    form.reset();
    companyInput.focus();
});

renderApplications();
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
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

let editingId = null;
const statTotal = document.getElementById("statTotal");
const statApplied = document.getElementById("statApplied");
const statInterview = document.getElementById("statInterview");
const statOffer = document.getElementById("statOffer");

// ---------- Helpers ----------
function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function resetForm() {
    editingId = null;
    form.reset();
    formTitle.textContent = "Add an application";
    submitBtn.textContent = "Add application";
    cancelEditBtn.hidden = true;
}

function startEdit(id) {
    const app = applications.find(function (item) {
        return item.id === id;
    });

    if (!app) {
        return;
    }

    editingId = id;
    companyInput.value = app.company;
    roleInput.value = app.role;
    statusInput.value = app.status;
    dateInput.value = app.dateApplied;
    linkInput.value = app.jobLink;
    notesInput.value = app.notes;

    formTitle.textContent = "Edit application";
    submitBtn.textContent = "Save changes";
    cancelEditBtn.hidden = false;

    form.scrollIntoView({ behavior: "smooth" });
    companyInput.focus();
}

function deleteApplication(id) {
    const confirmed = confirm("Delete this application?");
    if (!confirmed) {
        return;
    }

    applications = applications.filter(function (app) {
        return app.id !== id;
    });

    if (editingId === id) {
        resetForm();
    }

    saveApplications();
    renderApplications();
}

cancelEditBtn.addEventListener("click", resetForm);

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

        const statusChange = document.createElement("div");
        statusChange.className = "status-change";

        const statusLabel = document.createElement("span");
        statusLabel.textContent = "Move to:";

        const statusSelect = document.createElement("select");
        statusSelect.className = "status-select";
        statusSelect.setAttribute("aria-label", `Change status for ${app.company}`);

        ["Saved", "Applied", "Interview", "Offer", "Rejected"].forEach(function (statusName) {
            const option = document.createElement("option");
            option.value = statusName;
            option.textContent = statusName;
            if (statusName === app.status) {
                option.selected = true;
            }
            statusSelect.appendChild(option);
        });
        statusSelect.addEventListener("change", function () {
            app.status = statusSelect.value;
            saveApplications();
            renderApplications();
        });

        statusChange.appendChild(statusLabel);
        statusChange.appendChild(statusSelect);
        main.appendChild(statusChange);

        const badge = document.createElement("span");
        badge.className = `badge badge-${app.status.toLowerCase()}`;
        badge.textContent = app.status;

        const actions = document.createElement("div");
        actions.className = "app-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "btn btn-small btn-edit";
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function () {
            startEdit(app.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn btn-small btn-delete";
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            deleteApplication(app.id);
        });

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

    if (editingId === null) {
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
    } else {
        const existing = applications.find(function (item) {
            return item.id === editingId;
        });
        existing.company = company;
        existing.role = role;
        existing.status = statusInput.value;
        existing.dateApplied = dateInput.value;
        existing.jobLink = linkInput.value.trim();
        existing.notes = notesInput.value.trim();
    }

    saveApplications();
    renderApplications();
    resetForm();
    companyInput.focus();
});

renderApplications();
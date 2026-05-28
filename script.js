const API_URL = 'http://localhost:5000/api';

let currentUser = null;

// AUTH ELEMENTS

const authPage = document.getElementById("authPage");
const mainWebsite = document.getElementById("mainWebsite");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const authMessage = document.getElementById("authMessage");

const logoutBtn = document.getElementById("logoutBtn");

// SWITCH FORMS

loginTab.addEventListener("click", () => {
    loginForm.style.display = "flex";
    signupForm.style.display = "none";
});

signupTab.addEventListener("click", () => {
    loginForm.style.display = "none";
    signupForm.style.display = "flex";
});

// SIGNUP

signupForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const fullname = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    try {

        const response = await fetch(`${API_URL}/users`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                fullname,
                email,
                password
            })

        });

        const data = await response.json();

        if (data.success) {

            authMessage.textContent = "Account created successfully.";

        } else {

            authMessage.textContent = data.message;

        }

    } catch (error) {

        authMessage.textContent = "Signup failed.";

    }

});

// LOGIN

loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value;

    try {

        const response = await fetch(`${API_URL}/users`);

        const data = await response.json();

        const user = data.data.find(u => u.email === email);

        if (user) {

            currentUser = user;

            authPage.style.display = "none";

            mainWebsite.style.display = "block";

            displayResources();

        } else {

            authMessage.textContent = "User not found.";

        }

    } catch (error) {

        authMessage.textContent = "Login failed.";

    }

});

// LOGOUT

logoutBtn.addEventListener("click", function () {

    currentUser = null;

    authPage.style.display = "flex";

    mainWebsite.style.display = "none";

});

// MAIN WEBSITE LOGIC

const resourceForm = document.getElementById("resourceForm");
const resourceContainer = document.getElementById("resourceContainer");
const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");
const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const totalResources = document.getElementById("totalResources");
const favoriteResources = document.getElementById("favoriteResources");
const pdfResources = document.getElementById("pdfResources");

const homePage = document.getElementById("homePage");
const dashboardPage = document.getElementById("dashboardPage");

document.getElementById("homeBtn").addEventListener("click", function () {

    homePage.style.display = "block";
    dashboardPage.style.display = "none";

});

document.getElementById("dashboardBtn").addEventListener("click", function () {

    homePage.style.display = "none";
    dashboardPage.style.display = "block";

    displayResources();

});

resourceForm.addEventListener("submit", addResource);

async function addResource(event) {

    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const type = document.getElementById("type").value;
    const description = document.getElementById("description").value.trim();

    const file = document.getElementById("fileUpload").files[0];

    const reader = new FileReader();

    reader.onload = async function (event) {

        const response = await fetch(`${API_URL}/resources`, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({

                title,
                subject,
                category: type,
                description,
                file_url: event.target.result,
                uploaded_by: currentUser.id,
                file_name: file.name

            })

        });

        const data = await response.json();

        if (data.success) {

            successMessage.textContent = "Resource added successfully.";

            resourceForm.reset();

            displayResources();

        }

    };

    reader.readAsDataURL(file);

}

async function displayResources() {

    resourceContainer.innerHTML = "";

    const response = await fetch(`${API_URL}/resources`);

    const data = await response.json();

    let resources = data.data;

    totalResources.textContent = resources.length;

    pdfResources.textContent =
        resources.filter(r => r.category === "PDF").length;

    favoriteResources.textContent =
        resources.filter(r => r.favorite == 1).length;

    resources.forEach(resource => {

        const card = document.createElement("div");

        card.classList.add("resource-card");

        card.innerHTML = `

            <h3>${resource.title}</h3>

            <p><strong>Subject:</strong> ${resource.subject}</p>

            <p><strong>Type:</strong> ${resource.category}</p>

            <p>${resource.description}</p>

            <div class="card-buttons">

                <a href="${resource.file_url}" target="_blank" class="open-btn">
                    Open
                </a>

                <a href="${resource.file_url}" download class="download-btn">
                    Download
                </a>

                <button class="favorite-btn">
                    ⭐ Favorite
                </button>

            </div>

        `;

        resourceContainer.appendChild(card);

    });

}
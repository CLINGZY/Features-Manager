
const container = document.getElementById("featuresContainer")
const filterButtons = document.querySelectorAll(".features-button")
const searchInput = document.getElementById("searchFeaturesInput")
const sortSelect = document.getElementById("featuresSortOptions")

const modal = document.getElementById("modal")
const modalTitle = document.getElementById("modalTitle")
const modalDescription = document.getElementById("modalDescription")
const modalStatus = document.getElementById("modalStatus")
const closeModal = document.getElementById("closeModal")


const addFeatureBtn = document.getElementById("addFeatureBtn")
const addModal = document.getElementById("addModal")
const closeAddModal = document.getElementById("closeAddModal")
const featureTitle = document.getElementById("featureTitle")
const featureDescription = document.getElementById("featureDescription")
const featureStatus = document.getElementById("featureStatus")
const submitFeature = document.getElementById("submitFeature")
const formError = document.getElementById("formError")


const dashboardToggle = document.querySelector(".dashboard-toggle")
const dashboardDropdown = document.querySelector(".dashboard-dropdown")
const dashboardLinks = document.querySelectorAll(".dashboard-dropdown-link")

const notification = document.getElementById("notification")
const headerLinks = document.querySelectorAll(".header-link")
const footerLinks = document.querySelectorAll(".footer-link")
const getStartedBtn = document.querySelector(".hero-features-link")
const featuresSection = document.getElementById("features")



let searchQuery =""
let debounceTimer;
let currentFilter = "all"
let currentSort = ""
let editingFeature = null;



let features = JSON.parse(localStorage.getItem("features"));

const hasSeeded = localStorage.getItem("featuresSeeded");

if (!features || features.length === 0) {

    if (!hasSeeded) {
        features = [
            {
                id: 1,
                title: "Dark Mode Support",
                description: "Toggle between light and dark themes for better UX.",
                status: "new"
            },
            {
                id: 2,
                title: "Analytics Dashboard",
                description: "Track user activity and feature usage in real time.",
                status: "popular"
            },
            {
                id: 3,
                title: "User Notifications",
                description: "Send real-time updates to users inside the app.",
                status: "new"
            },
            {
                id: 4,
                title: "Feature Voting System",
                description: "Let users vote on what should be built next.",
                status: "popular"
            },
            {
                id: 5,
                title: "Export Data",
                description: "Download feature data as JSON or CSV.",
                status: "new"
            }
        ];

        localStorage.setItem("features", JSON.stringify(features));
        localStorage.setItem("featuresSeeded", "true");
    } else {
        features = [];
        localStorage.setItem("features", JSON.stringify(features));
    }
}









document.querySelector('[data-filter="all"]').style.backgroundColor = "hsl(257, 76%, 63%)"
document.querySelector('[data-filter="all"]').style.color = "white"



dashboardToggle.addEventListener("click", (e) => {
    e.stopPropagation()
    
    dashboardDropdown.classList.toggle("show-dashboard-dropdown")
})

document.addEventListener("click", (e) => {
    if (!e.target.closest(".dashboard")) {
        dashboardDropdown.classList.remove("show-dashboard-dropdown")
    }
})


dashboardLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        showNotification(`${link.textContent} clicked`)

        dashboardDropdown.classList.remove("show-dashboard-dropdown")
    })
})


headerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault()

        if (link.textContent.trim() === "Features") {
            featuresSection.scrollIntoView({behavior: "smooth"})
            showNotification("Features section")
        }

        if (link.textContent.trim() === "Home") {
            window.scrollTo({top: 0, behavior: "smooth"})
            showNotification("Home section")
        }

        
    })
})


function showNotification(message) {
    notification.textContent = message
    notification.classList.add("show")

    setTimeout(() => {
        notification.classList.remove("show")
    }, 3000)
}


addFeatureBtn.addEventListener("click", () => {
    featureDescription.value = ""
    featureStatus.selectedIndex = 0
    featureTitle.value = ""
    formError.textContent = ""

    editingFeature = null

    addModal.classList.add("active")
})


closeAddModal.addEventListener("click", () => {
    addModal.classList.remove("active")
})

addModal.addEventListener("click", (e) => {
    if (e.target === addModal) {
        addModal.classList.remove("active")
    }
})




closeModal.addEventListener("click", () => {
    modal.classList.remove("active")
})

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active")
    }
})



sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value
    renderFeatures()
})



searchInput.addEventListener("input", (e) => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
        searchQuery = e.target.value.toLowerCase().trim()
        renderFeatures()
    }, 500)
})


filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.style.backgroundColor = "white"
            btn.style.color = "black"
        })
        currentFilter = button.dataset.filter
        renderFeatures()
        button.style.backgroundColor = "hsl(257, 76%, 63%)"
        button.style.color = "white"
    })
})



const savedFeatures = JSON.parse(localStorage.getItem("features"))

if (!savedFeatures || savedFeatures.length === 0) {
    localStorage.setItem("features", JSON.stringify(features))
}
else {
    features.length = 0
    features.push(...savedFeatures)
}




getStartedBtn.addEventListener("click", (e) => {
    e.preventDefault()

    featuresSection.scrollIntoView({behavior: "smooth"})

    addFeatureBtn.classList.add("pulse")

    setTimeout(() => {
        addFeatureBtn.classList.remove("pulse")
    }, 3000)
})








footerLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault()
        showNotification(`${link.textContent} page coming soon`)
    })
})




function renderFeatures () {
    container.innerHTML = "";

    const filtered = features.filter(feature => {
        if (currentFilter !== "all" && feature.status !== currentFilter) {
            return false;
        }

        if (searchQuery && !feature.title.toLowerCase().includes(searchQuery)) {
            return false;
        }

        return true;
    })


     if (filtered.length === 0) {
        container.innerHTML =  `<p>No features found.</p>`
        return
    }


    if (currentSort ==="a-z") {
        filtered.sort((a,b) => {
            return a.title.localeCompare(b.title)
        })
    }

    if (currentSort ==="z-a") {
        filtered.sort((a,b) => {
            return b.title.localeCompare(a.title)
        })
    }
    


    filtered.forEach(feature => {
        const card = document.createElement("div")
        card.classList.add("feature-card")
        card.innerHTML = `
            <h3>${feature.title}</h3>
            <p>${feature.description}</p>
            <span>${feature.status}</span>
            <div>
            <button class="view-btn feature-card-button" aria-label="View feature details">View</button>
            <button class="edit-btn feature-card-button" aria-label="Edit Feature">Edit</button>
            <button class="delete-btn feature-card-button" aria-label="Delete feature">Delete</button>
            </div>`;

        const viewBtn = card.querySelector(".view-btn")
        const deleteBtn = card.querySelector(".delete-btn");
        const editBtn = card.querySelector(".edit-btn")


        editBtn.addEventListener("click", () => {
            featureTitle.value = feature.title
            featureDescription.value = feature.description
            featureStatus.value = feature.status

            editingFeature = feature; // 🔥 THIS is key

            addModal.classList.add("active")
        })


        deleteBtn.addEventListener("click", () => {
            const index = features.findIndex(f => 
                f.id === feature.id )

                if (index !== -1) {
                    features.splice(index, 1)
                    
                    localStorage.setItem("features", JSON.stringify(features))
                    renderFeatures()
                    showNotification("Feature deleted")
                }
           
        })

        viewBtn.addEventListener("click", () => {
            modalTitle.textContent = feature.title
            modalDescription.textContent = feature.description
            modalStatus.textContent = feature.status

            modal.classList.add("active")
        })

        container.appendChild(card)
    })
}


document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.remove("active")

        addModal.classList.remove("active")
    }
})



submitFeature.addEventListener("click", () => {

    const title = featureTitle.value.trim()
    const description = featureDescription.value.trim()
    const status = featureStatus.value

    if (!title || !description || !status) {
        formError.textContent = "All fields are required"
        return
    }

    // 🔥 CHECK IF EDITING
    if (editingFeature) {
        editingFeature.title = title
        editingFeature.description = description
        editingFeature.status = status

        showNotification("Feature updated")
        editingFeature = null; // reset
    } else {
        // ADD NEW
        if (features.some(f => f.title === title && f !== editingFeature)) {
            formError.textContent = "Feature title already exists"
            return
        }

        features.push({id: Date.now(), title, description, status })
        showNotification("Feature added successfully")
    }

    localStorage.setItem("features", JSON.stringify(features))

    // RESET FORM
    featureTitle.value = ""
    featureDescription.value = ""
    featureStatus.selectedIndex = 0
    formError.textContent = ""

    renderFeatures()
    addModal.classList.remove("active")
})



renderFeatures()

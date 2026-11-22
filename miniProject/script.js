
// =====================================
// 1. JOB DATA
// =====================================

let jobs = [

    {
        id: 1,
        title: "Frontend Developer",
        company: "Google",
        category: "Frontend",
        location: "Bangalore",
        type: "Internship",
        experience: "Fresher",
        salary: "₹25,000/month",
        description: "Work with HTML, CSS, JavaScript and modern frontend technologies.",
        skills: ["HTML", "CSS", "JavaScript"],
        date: "2026-11-20"
    },

    {
        id: 2,
        title: "Backend Developer",
        company: "Microsoft",
        category: "Backend",
        location: "Hyderabad",
        type: "Full Time",
        experience: "1-3 Years",
        salary: "₹8-12 LPA",
        description: "Develop backend services and REST APIs.",
        skills: ["Node.js", "Express", "MongoDB"],
        date: "2026-11-19"
    },

    {
        id: 3,
        title: "React Developer",
        company: "Amazon",
        category: "Frontend",
        location: "Remote",
        type: "Remote",
        experience: "0-1 Years",
        salary: "₹30,000/month",
        description: "Build responsive user interfaces using React.",
        skills: ["React", "JavaScript", "CSS"],
        date: "2026-11-18"
    },

    {
        id: 4,
        title: "Full Stack Developer",
        company: "Infosys",
        category: "Full Stack",
        location: "Pune",
        type: "Full Time",
        experience: "1-3 Years",
        salary: "₹6-9 LPA",
        description: "Work on frontend and backend application development.",
        skills: ["HTML", "Node.js", "MongoDB"],
        date: "2026-11-17"
    },

    {
        id: 5,
        title: "UI UX Designer",
        company: "Adobe",
        category: "Design",
        location: "Noida",
        type: "Internship",
        experience: "Fresher",
        salary: "₹20,000/month",
        description: "Design user-friendly digital experiences.",
        skills: ["Figma", "UI Design", "Prototyping"],
        date: "2026-11-16"
    },

    {
        id: 6,
        title: "Data Analyst",
        company: "TCS",
        category: "Data",
        location: "Delhi",
        type: "Full Time",
        experience: "0-1 Years",
        salary: "₹4-6 LPA",
        description: "Analyze datasets and generate useful insights.",
        skills: ["Python", "SQL", "Excel"],
        date: "2026-11-15"
    },

    {
        id: 7,
        title: "Java Developer",
        company: "Wipro",
        category: "Backend",
        location: "Gurgaon",
        type: "Full Time",
        experience: "1-3 Years",
        salary: "₹5-8 LPA",
        description: "Develop Java-based applications and services.",
        skills: ["Java", "Spring Boot", "SQL"],
        date: "2026-11-14"
    },

    {
        id: 8,
        title: "Frontend Intern",
        company: "Flipkart",
        category: "Frontend",
        location: "Remote",
        type: "Internship",
        experience: "Fresher",
        salary: "₹15,000/month",
        description: "Assist in building modern web interfaces.",
        skills: ["HTML", "CSS", "JavaScript"],
        date: "2026-11-13"
    },

    {
        id: 9,
        title: "Python Developer",
        company: "IBM",
        category: "Backend",
        location: "Mumbai",
        type: "Full Time",
        experience: "3+ Years",
        salary: "₹10-15 LPA",
        description: "Build applications and automation tools using Python.",
        skills: ["Python", "Django", "SQL"],
        date: "2026-11-12"
    },

    {
        id: 10,
        title: "Full Stack Intern",
        company: "Paytm",
        category: "Full Stack",
        location: "Noida",
        type: "Internship",
        experience: "Fresher",
        salary: "₹18,000/month",
        description: "Learn and develop full stack web applications.",
        skills: ["JavaScript", "Node.js", "MongoDB"],
        date: "2026-11-11"
    },

    {
        id: 11,
        title: "Graphic Designer",
        company: "Canva",
        category: "Design",
        location: "Remote",
        type: "Part Time",
        experience: "0-1 Years",
        salary: "₹12,000/month",
        description: "Create creative graphics and visual content.",
        skills: ["Canva", "Photoshop", "Design"],
        date: "2026-11-10"
    },

    {
        id: 12,
        title: "Data Science Intern",
        company: "Deloitte",
        category: "Data",
        location: "Bangalore",
        type: "Internship",
        experience: "Fresher",
        salary: "₹22,000/month",
        description: "Work with datasets and machine learning projects.",
        skills: ["Python", "Pandas", "Machine Learning"],
        date: "2026-11-09"
    }

];


// =====================================
// 2. LOCAL STORAGE
// =====================================

let savedJobs = JSON.parse(
    localStorage.getItem("savedJobs")
) || [];

let applications = JSON.parse(
    localStorage.getItem("applications")
) || [];


// =====================================
// 3. DISPLAY JOBS
// =====================================

function displayJobs(jobList) {

    let container = document.getElementById("jobContainer");

    let noJobs = document.getElementById("noJobs");

    container.innerHTML = "";

    document.getElementById("totalJobs").textContent =
        jobs.length + "+";

    document.getElementById("resultCount").textContent =
        "Showing " + jobList.length + " jobs";

    if (jobList.length === 0) {

        noJobs.hidden = false;

        return;

    }

    noJobs.hidden = true;

    jobList.forEach(function(job) {

        let isSaved = savedJobs.includes(job.id);

        let card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `

            <div class="job-top">

                <div class="company-logo">
                    ${job.company.charAt(0)}
                </div>

                <button class="save-btn"
                    onclick="toggleSave(${job.id})">

                    ${isSaved ? "❤️" : "🤍"}

                </button>

            </div>

            <h3>${job.title}</h3>

            <p class="company-name">${job.company}</p>

            <div class="job-info">

                <span>📍 ${job.location}</span>

                <span>${job.type}</span>

                <span>${job.experience}</span>

            </div>

            <p class="job-salary">💰 ${job.salary}</p>

            <div class="job-bottom">

                <p>Posted: ${job.date}</p>

                <button class="details-btn"
                    onclick="showDetails(${job.id})">

                    View Details

                </button>

            </div>

        `;

        container.appendChild(card);

    });

}


// =====================================
// 4. SEARCH JOBS
// =====================================

function searchJobs() {

    let searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    let locationValue = document
        .getElementById("locationInput")
        .value.toLowerCase()
        .trim();

    let filteredJobs = jobs.filter(function(job) {

        let matchesSearch =
            job.title.toLowerCase().includes(searchValue) ||
            job.company.toLowerCase().includes(searchValue) ||
            job.category.toLowerCase().includes(searchValue) ||
            job.skills.some(function(skill) {
                return skill.toLowerCase().includes(searchValue);
            });

        let matchesLocation =
            job.location.toLowerCase().includes(locationValue);

        return matchesSearch && matchesLocation;

    });

    applyCurrentFilters(filteredJobs);

}


// =====================================
// 5. APPLY FILTERS
// =====================================

function applyFilters() {

    let filteredJobs = jobs;

    applyCurrentFilters(filteredJobs);

}


function applyCurrentFilters(jobList) {

    let category = document.getElementById("categoryFilter").value;

    let type = document.getElementById("typeFilter").value;

    let experience = document.getElementById("experienceFilter").value;

    let sort = document.getElementById("sortFilter").value;


    // Category Filter

    if (category !== "All") {

        jobList = jobList.filter(function(job) {

            return job.category === category;

        });

    }


    // Job Type Filter

    if (type !== "All") {

        jobList = jobList.filter(function(job) {

            return job.type === type;

        });

    }


    // Experience Filter

    if (experience !== "All") {

        jobList = jobList.filter(function(job) {

            return job.experience === experience;

        });

    }


    // Sorting

    if (sort === "latest") {

        jobList.sort(function(a, b) {

            return new Date(b.date) - new Date(a.date);

        });

    }


    if (sort === "salary") {

        jobList.sort(function(a, b) {

            return salaryValue(b.salary) - salaryValue(a.salary);

        });

    }

    displayJobs(jobList);

}


// Convert salary into comparable numeric values

function salaryValue(salary) {

    let numbers = salary.match(/[\d.]+/g);

    if (!numbers) return 0;

    return Number(numbers[0]);

}


// =====================================
// 6. RESET FILTERS
// =====================================

function resetFilters() {

    document.getElementById("searchInput").value = "";

    document.getElementById("locationInput").value = "";

    document.getElementById("categoryFilter").value = "All";

    document.getElementById("typeFilter").value = "All";

    document.getElementById("experienceFilter").value = "All";

    document.getElementById("sortFilter").value = "latest";

    displayJobs(jobs);

}


// =====================================
// 7. SAVE / UNSAVE JOBS
// =====================================

function toggleSave(id) {

    if (savedJobs.includes(id)) {

        savedJobs = savedJobs.filter(function(jobId) {

            return jobId !== id;

        });

    } else {

        savedJobs.push(id);

    }

    localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
    );

    applyFilters();

    displaySavedJobs();

}


// =====================================
// 8. DISPLAY SAVED JOBS
// =====================================

function displaySavedJobs() {

    let container = document.getElementById("savedContainer");

    container.innerHTML = "";

    if (savedJobs.length === 0) {

        container.innerHTML = "<p>No saved jobs yet.</p>";

        return;

    }

    savedJobs.forEach(function(id) {

        let job = jobs.find(function(item) {

            return item.id === id;

        });

        if (!job) return;

        let card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `

            <h3>${job.title}</h3>

            <p class="company-name">${job.company}</p>

            <p>${job.location}</p>

            <p class="job-salary">${job.salary}</p>

            <button class="details-btn"
                onclick="showDetails(${job.id})">

                View Details

            </button>

            <button class="save-btn"
                onclick="toggleSave(${job.id})">

                Remove ❤️

            </button>

        `;

        container.appendChild(card);

    });

}


// =====================================
// 9. JOB DETAILS MODAL
// =====================================

function showDetails(id) {

    let job = jobs.find(function(item) {

        return item.id === id;

    });

    if (!job) return;

    let modal = document.getElementById("jobModal");

    let modalBody = document.getElementById("modalBody");

    let alreadyApplied = applications.includes(job.id);

    modalBody.innerHTML = `

        <h2>${job.title}</h2>

        <h3>${job.company}</h3>

        <p>📍 Location: ${job.location}</p>

        <p>💼 Job Type: ${job.type}</p>

        <p>🎓 Experience: ${job.experience}</p>

        <p>💰 Salary: ${job.salary}</p>

        <hr>

        <h3>Job Description</h3>

        <p>${job.description}</p>

        <h3>Required Skills</h3>

        <p>${job.skills.join(", ")}</p>

        <button class="modal-apply"
            onclick="applyJob(${job.id})"
            ${alreadyApplied ? "disabled" : ""}>

            ${alreadyApplied ? "Already Applied" : "Apply Now"}

        </button>

    `;

    modal.style.display = "flex";

}


// Close Modal

function closeModal() {

    document.getElementById("jobModal").style.display = "none";

}


// Close modal when clicking outside

document.getElementById("jobModal").addEventListener(
    "click",
    function(event) {

        if (event.target === this) {

            closeModal();

        }

    }
);


// =====================================
// 10. APPLY FOR JOB
// =====================================

function applyJob(id) {

    if (applications.includes(id)) {

        alert("You have already applied for this job!");

        return;

    }

    applications.push(id);

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    alert("Application submitted successfully!");

    closeModal();

    displayApplications();

}


// =====================================
// 11. DISPLAY APPLICATIONS
// =====================================

function displayApplications() {

    let container = document.getElementById("applicationContainer");

    container.innerHTML = "";

    if (applications.length === 0) {

        container.innerHTML = "<p>You haven't applied for any jobs yet.</p>";

        return;

    }

    applications.forEach(function(id) {

        let job = jobs.find(function(item) {

            return item.id === id;

        });

        if (!job) return;

        let card = document.createElement("div");

        card.className = "application-card";

        card.innerHTML = `

            <div>

                <h3>${job.title}</h3>

                <p>${job.company} | ${job.location}</p>

            </div>

            <span class="applied-label">
                Applied
            </span>

        `;

        container.appendChild(card);

    });

}


// =====================================
// 12. SCROLL TO JOBS
// =====================================

function scrollToJobs() {

    document.getElementById("jobs").scrollIntoView({

        behavior: "smooth"

    });

}


// =====================================
// 13. SEARCH ON ENTER
// =====================================

document.getElementById("searchInput").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            searchJobs();

        }

    }
);

document.getElementById("locationInput").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            searchJobs();

        }

    }
);


// =====================================
// 14. INITIAL DISPLAY
// =====================================

displayJobs(jobs);

displaySavedJobs();

displayApplications();

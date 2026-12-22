// ================= SAMPLE DONORS =================

let donors = JSON.parse(localStorage.getItem("donors")) || [
    {
        name: "Sneha K",
        age: 22,
        phone: "9876543210",
        location: "Mangalore",
        blood: "A+"
    },
    {
        name: "Rohit P",
        age: 28,
        phone: "9876543211",
        location: "Udupi",
        blood: "O+"
    },
    {
        name: "Fathima S",
        age: 25,
        phone: "9876543212",
        location: "Mangalore",
        blood: "B+"
    },
    {
        name: "Arjun M",
        age: 31,
        phone: "9876543213",
        location: "Kasaragod",
        blood: "AB+"
    }
];


let requests =
    JSON.parse(localStorage.getItem("requests")) || [
        {
            patient: "Rahul",
            blood: "O+",
            units: 2,
            hospital: "City Hospital",
            urgency: "Emergency"
        },
        {
            patient: "Anjali",
            blood: "A+",
            units: 1,
            hospital: "KMC Hospital",
            urgency: "Urgent"
        }
    ];


// ================= INITIAL LOAD =================

document.addEventListener("DOMContentLoaded", function () {

    displayDonors(donors);

    displayRequests();

    updateStatistics();

    registerServiceWorker();

});


// ================= DONOR DISPLAY =================

function displayDonors(list) {

    const donorList =
        document.getElementById("donorList");

    donorList.innerHTML = "";

    if (list.length === 0) {

        donorList.innerHTML = `
            <p>No donors found.</p>
        `;

        return;
    }


    list.forEach(function (donor) {

        const firstLetter =
            donor.name.charAt(0).toUpperCase();


        donorList.innerHTML += `

            <div class="donor-card">

                <div class="donor-top">

                    <div class="avatar">
                        ${firstLetter}
                    </div>

                    <div>

                        <h3>${donor.name}</h3>

                        <small>${donor.age} years old</small>

                    </div>

                </div>


                <span class="blood-badge">
                    ${donor.blood}
                </span>

                <span class="available">
                    ● Available
                </span>

                <p class="donor-location">
                    📍 ${donor.location}
                </p>

            </div>

        `;

    });

}


// ================= SEARCH DONORS =================

function searchDonors() {

    const search =
        document.getElementById("donorSearch")
        .value
        .toLowerCase();

    const blood =
        document.getElementById("bloodFilter")
        .value;


    const filtered =
        donors.filter(function (donor) {

            const matchesSearch =
                donor.name.toLowerCase().includes(search) ||
                donor.location.toLowerCase().includes(search);

            const matchesBlood =
                blood === "" ||
                donor.blood === blood;

            return matchesSearch && matchesBlood;

        });


    displayDonors(filtered);

}


// ================= DONOR FORM =================

document.getElementById("donorForm")
.addEventListener("submit", function (event) {

    event.preventDefault();


    const newDonor = {

        name:
            document.getElementById("donorName").value,

        age:
            document.getElementById("donorAge").value,

        phone:
            document.getElementById("donorPhone").value,

        location:
            document.getElementById("donorLocation").value,

        blood:
            document.getElementById("donorBlood").value

    };


    donors.push(newDonor);


    localStorage.setItem(
        "donors",
        JSON.stringify(donors)
    );


    displayDonors(donors);

    updateStatistics();

    this.reset();

    showToast(
        "Successfully registered as a donor ❤️"
    );

    scrollToSection("donors");

});


// ================= BLOOD REQUEST =================

document.getElementById("requestForm")
.addEventListener("submit", function (event) {

    event.preventDefault();


    const newRequest = {

        patient:
            document.getElementById("patientName").value,

        blood:
            document.getElementById("requestBlood").value,

        units:
            document.getElementById("units").value,

        hospital:
            document.getElementById("hospital").value,

        urgency:
            document.getElementById("urgency").value,

        notes:
            document.getElementById("notes").value

    };


    requests.push(newRequest);


    localStorage.setItem(
        "requests",
        JSON.stringify(requests)
    );


    displayRequests();

    updateStatistics();

    this.reset();


    showToast(
        "Blood request submitted successfully 🚨"
    );


    scrollToSection("requests");

});


// ================= REQUEST DISPLAY =================

function displayRequests() {

    const requestList =
        document.getElementById("requestList");

    requestList.innerHTML = "";


    requests.forEach(function (request) {

        requestList.innerHTML += `

            <div class="request-card">

                <h3>
                    ${request.patient}
                </h3>

                <p>
                    🩸 Blood Group:
                    <strong>${request.blood}</strong>
                </p>

                <p>
                    💉 Units Required:
                    ${request.units}
                </p>

                <p>
                    🏥 ${request.hospital}
                </p>

                <span class="urgency">
                    ${request.urgency}
                </span>

            </div>

        `;

    });

}


// ================= STATISTICS =================

function updateStatistics() {

    document.getElementById("donorCount")
        .textContent = donors.length + "+";


    document.getElementById("requestCount")
        .textContent = requests.length + "+";

}


// ================= NAVIGATION =================

function scrollToSection(sectionId) {

    document.getElementById(sectionId)
        .scrollIntoView({
            behavior: "smooth"
        });

}


function toggleMenu() {

    document
        .getElementById("navMenu")
        .classList.toggle("active");

}


// ================= LOGIN =================

function openLogin() {

    document
        .getElementById("loginModal")
        .classList.add("show");

}


function closeLogin() {

    document
        .getElementById("loginModal")
        .classList.remove("show");

}


function loginUser() {

    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;

    const message =
        document.getElementById("loginMessage");


    if (email === "" || password === "") {

        message.textContent =
            "Please enter email and password.";

        return;
    }


    message.textContent =
        "Login successful! Welcome to BloodConnect ❤️";


    setTimeout(function () {

        closeLogin();

    }, 1500);

}


// ================= TOAST =================

function showToast(message) {

    const toast =
        document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(function () {

        toast.classList.remove("show");

    }, 3000);

}


// ================= SERVICE WORKER =================

function registerServiceWorker() {

    if ("serviceWorker" in navigator) {

        navigator.serviceWorker
            .register("service-worker.js")
            .then(function () {

                console.log(
                    "Service Worker registered successfully."
                );

            })
            .catch(function (error) {

                console.log(
                    "Service Worker registration failed:",
                    error
                );

            });

    }

}
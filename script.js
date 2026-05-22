function downloadCV(){
    alert("CV Download Started...");
}

// Dynamic Project Data
const projects = [
    {
        title: "Portfolio Website",
        description: "Responsive personal portfolio using HTML CSS and JavaScript"
    },
    {
        title: "Landing Page",
        description: "Modern business landing page with responsive design"
    },
    {
        title: "Weather App",
        description: "JavaScript weather app using API integration"
    }
];

const projectContainer = document.getElementById("projectContainer");

projects.forEach((project) => {

    const card = document.createElement("div");
    card.classList.add("project-card");

    card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
    `;

    projectContainer.appendChild(card);

});


window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){
        navbar.style.background = "#1e293b";
    }
    else{
        navbar.style.background = "#111827";
    }

});
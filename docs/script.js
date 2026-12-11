const projects = [
    {
        title: "My Website Project",
        description: "A responsive website project created using HTML and CSS.",
        category: "Web Design",
        imageURL: "Pics/projectPic.jpg",
        link: "#"
    },
    {
        title: "Portfolio Website",
        description: "A personal portfolio website showcasing my projects and skills.",
        category: "Portfolio",
        imageURL: "Pics/projectPic.jpg",
        link: "#"
    },
    {
        title: "Business Website",
        description: "A responsive website designed for a small business.",
        category: "Business",
        imageURL: "Pics/projectPic.jpg",
        link: "#"
    }
];
function renderProjects(projectsToDisplay) {

    const container = document.getElementById("project-container");

    container.innerHTML = "";

    projectsToDisplay.forEach(function(project) {

        const card = `
            <article class="project-card">

                <div class="image-container">
                    <img src="${project.imageURL}" alt="${project.title}">
                    <span class="category-badge">${project.category}</span>
                </div>

                <div class="card-content">
                    <h2>${project.title}</h2>

                    <p>${project.description}</p>

                    <a href="${project.link}" class="project-button">
                        View Project
                    </a>
                </div>

            </article>
        `;

        container.innerHTML += card;
    });
}

renderProjects(projects);


const searchInput = document.getElementById("project-search");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredProjects = projects.filter(function (project) {

        const title = project.title.toLowerCase();
        const description = project.description.toLowerCase();
        const category = project.category.toLowerCase();

        return (
            title.includes(searchText) ||
            description.includes(searchText) ||
            category.includes(searchText)
        );
    });

    console.log("Search text:", searchText);
    console.log("Filtered projects:", filteredProjects);

    renderProjects(filteredProjects);
});
$(document).ready(function () {

    $(".section").hide();
    $("#about").show();

    $("nav a").click(function (e) {
        e.preventDefault();

        let target = $(this).data("target");

        $(".section").hide();
        $("#" + target).fadeIn(300);

        $("nav a").removeClass("active");
        $(this).addClass("active");
    });

});

function toggleSkills() {
    let skills = document.getElementById("skillList");
    if (skills.style.display === "none") {
        skills.style.display = "block";
    } else {
        skills.style.display = "none";
    }
}

document.getElementById("loadProjects").onclick = function() {
    let projects = ["Library System", "Web Resume", "Manga App"];
    let container = document.getElementById("projectContainer");

    container.innerHTML = "";
    projects.forEach(function(project) {
        let p = document.createElement("p");
        p.textContent = project;
        container.appendChild(p);
    });
};

document.getElementById("contactForm").onsubmit = function(event) {
    event.preventDefault();
    
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === "") {
        document.getElementById("formMsg").textContent = "Please fill all required fields.";
    } else {
        document.getElementById("formMsg").textContent = "Message sent!";
    }
}; 

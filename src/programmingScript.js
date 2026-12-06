// var x = false;

let designLinks = document.getElementById("designLinks");
let codingLinks = document.getElementById("codingLinks");
let servicesLinks = document.getElementById("servicesLinks");
let websiteLinks = document.getElementById("websiteLinks");
let gameLinks = document.getElementById("gameLinks");
let appLinks = document.getElementById("appLinks");

function whichResources(resNum){
    switch(resNum){
        case 0:            
            res = designLinks;
            break;
        case 1:            
            res = codingLinks;
            break;
        case 2:            
            res = servicesLinks;
            break;
        case 3:            
            res = websiteLinks;
            break;
        case 4:            
            res = gameLinks;
            break;
        case 5:            
            res = appLinks;
            break;
        default:            
            break;
    }

    if (res.style.display !== "none") {
        res.style.display = "none";
    } else {
        res.style.display = "block";
    }
}


document.getElementById("resourcesTopic").addEventListener("click", () => {
    if (document.getElementById("resourcesLink").style.display !== "none") {
        document.getElementById("resourcesLink").style.display = "none";
    } else {
        document.getElementById("resourcesLink").style.display = "grid";
    }
});
document.getElementById("projectsTopic").addEventListener("click", () => {
    if (document.getElementById("projectsLink").style.display !== "none") {
        document.getElementById("projectsLink").style.display = "none";
    } else {
        document.getElementById("projectsLink").style.display = "grid";
    }
});



// document.addEventListener("pointerover", (event) => {
//     const element = event.target.closest(".linkContainer");

//     if (x && element && !element.contains(event.relatedTarget)) {
//         element.style.backgroundColor = "var(--colorLighterBG)";
//     }
// });

// document.addEventListener("pointerout", (event) => {
//     const element = event.target.closest(".linkContainer");

//     if (element && !element.contains(event.relatedTarget)) {
//         element.style.backgroundColor = "";
//     }
// });

// document.querySelectorAll(".linkContainer").addEventListener("mouseenter", () => {
//     document.querySelectorAll(".linkContainer").style.backgroundColor = "var(--colorLighterBG)";
// });
// document.querySelectorAll(".linkContainer").addEventListener("mouseleave", () => {
//     document.querySelectorAll(".linkContainer").style.backgroundColor = "";
// });

// let linkContainer = document.querySelectorAll(".linkContainer");

// document.querySelectorAll(".linkContainer").forEach(linkContainer => {
//         linkContainer.style.backgroundColor = "var(--colorLighterBG)";
//     });


// function colorChange(x = false){
//     if(x){
//         document.querySelectorAll(".linkContainer").forEach((element) => {
//             element.addEventListener("mouseenter", () => {
//                 element.style.backgroundColor = "var(--colorLighterBG)";
//             });
//         });
//         document.querySelectorAll(".linkContainer").forEach((element) => {
//             element.addEventListener("mouseleave", () => {
//                 element.style.backgroundColor = "";
//             });
//         });
//     }
// }

// colorChange();
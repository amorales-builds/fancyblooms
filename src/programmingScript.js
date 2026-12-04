// var x = false;

// function resourcesLinks() {
//     if (document.getElementById("designLinks").style.display != "none") {
//         document.getElementById("designLinks").style.display = "none";
//         document.getElementById("codingLinks").style.display = "none";
//         document.getElementById("servicesLinks").style.display = "none";
//         x = true;
//     } else {
//         document.getElementById("designLinks").style.display = "block";
//         document.getElementById("codingLinks").style.display = "block";
//         document.getElementById("servicesLinks").style.display = "block";
//         x = false;
//     }
// }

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

const art = [
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
    ["/private/colorArt/colorFace.jpg", "cute"],
    ["/private/colorArt/magicalPen.jpg", "cute"],
    ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/colorArt/ycBloody.jpg", "creepy"],
];


const gallery = document.getElementById("gallery");

function displayArt(vibe = "all") {
    gallery.innerHTML = "";

    art.forEach((file, index) => {

        // Skip images that don't match the selected category
        if (vibe !== "all" && file[1] !== vibe) {
            return;
        }

        const img = document.createElement("img");

        img.src = file[0];
        img.alt = `Artwork ${index + 1}`;
        img.loading = "lazy";

        // img.addEventListener("click", () => {
        //     document.getElementById("preview").src = img.src;
        //     document.getElementById("lightbox").style.display = "flex";
        // });

        gallery.appendChild(img);
    });
}

// Filter buttons
document.getElementById("all").addEventListener("click", () => {
    displayArt("all");
});

document.getElementById("cute").addEventListener("click", () => {
    displayArt("cute");
});

document.getElementById("neutral").addEventListener("click", () => {
    displayArt("neutral");
});

document.getElementById("creepy").addEventListener("click", () => {
    displayArt("creepy");
});

// Show all images initially
displayArt();

// const gallery = document.getElementById("gallery");

// art.forEach((file, index) => {
//     const img = document.createElement("img");

//     img.src = file[0];
//     img.alt = `Artwork ${index + 1}`;
//     img.loading = "lazy";
//     img.dataset.category = file[1];

//     img.addEventListener("click", () => {
//         document.getElementById("preview").src = img.src;
//         document.getElementById("lightbox").style.display = "flex";
//     });

//     gallery.appendChild(img);
// });

// async function artPics(){
//     const image = document.createElement("div");
//     image.style.backgroundImage = "/private/colorArt/ycBloody.jpg";
// }

// async function artPics(index = 0, filterChoice = 0, subChoice = 0, isAll = true) {

//     const content = document.getElementById("gallery");

//     if (index == null) index = 0;

//     var y;
//     var chosenFiles;

//     if (isAll){
//         chosenFiles = art;

//         document.getElementById("filterName").textContent = "@@@@@@@@@@@@@@@@@";

//         //buttons
//         navNumbers.innerHTML = "";

//         chosenFiles.forEach((file, i) => {
//             const button = document.createElement("button");

//             button.innerText = `${i + 1}`;
//             button.onclick = () => artPics(i, filterChoice, subChoice, isAll);

//             navNumbers.appendChild(button);
//         });
//         // buttonFiles(chosenFiles);
//         // document.getElementById("navNumbers").style.display = "inline";        
//     }
//     else{

//         switch(filterChoice) {
//             case 0: //buildings
//                 switch(subChoice) {
//                     case 0: 
//                         y = "hospital";  
//                         break;
//                     case 1: 
//                         y = "circus";  
//                         break;                
//                 }
//                 break;
                
//             case 1: //names
//                 switch(subChoice) {
//                     case 0: 
//                         y = "Grigory Ivanov";  
//                         break;
//                     case 1: 
//                         y = "Ringmaster";  
//                         break;                
//                 }
//                 break;        
//         }

//         chosenFiles = art.filter(file => file[filterChoice] === y);

//         document.getElementById("filterName").textContent = "REPORTS @ —  " + y.toUpperCase();

//         //buttons   
//         navNumbers.innerHTML = "";

//         chosenFiles.forEach((file, i) => {
//             const button = document.createElement("button");

//             button.innerText = `${i + 1}`;
//             button.onclick = () => artPics(i, filterChoice, subChoice, isAll);

//             navNumbers.appendChild(button);
//         });

//     }

//     const [type, name, path] = chosenFiles[index];

//     const response = await fetch(path);

//     const text = await response.text();

//     content.innerText = text;

// }


// art.forEach((file, index) => {
//     const button = document.createElement("button");

//     button.innerText = `${index + 1}`;
//     button.onclick = () => navFiles(index);

//     document.getElementById("navNumbers").appendChild(button);
// });


function spotlight(){    
    document.getElementById("spotlightArt").textContent = "url(https://www.endangeredwolfcenter.org/wp-content/uploads/2021/11/MJS_6479-Lucky_1.jpg)";
}


document.getElementById("topPage").addEventListener('click', async () => { 
    // window.scrollTo(0, 0);
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
    })
})

var colorBtn_pressed = true;
var sketchesBtn_pressed = false;
var comicsBtn_pressed = false;

// document.getElementById("colorBtn").addEventListener('click', async () => { 
//     colorBtn_pressed = true;
// })
// document.getElementById("sketchesBtn").addEventListener('click', async () => { 
//     sketchesBtn_pressed = true;
// })
// document.getElementById("comicsBtn").addEventListener('click', async () => { 
//     comicsBtn_pressed = true;
// })

function gallerySelection(select = 0){

    document.getElementById("colorBtn").style.color = "";
    // document.getElementById("colorBtn").style.fontWeight = "";
    document.getElementById("colorBtn").style.backgroundColor = "";
    document.getElementById("colorBtn").style.borderColor = "";
    document.getElementById("sketchesBtn").style.color = "";
    // document.getElementById("sketchesBtn").style.fontWeight = "";
    document.getElementById("sketchesBtn").style.backgroundColor = "";
    document.getElementById("sketchesBtn").style.borderColor = "";
    document.getElementById("comicsBtn").style.color = "";
    // document.getElementById("comicsBtn").style.fontWeight = "";
    document.getElementById("comicsBtn").style.backgroundColor = "";
    document.getElementById("comicsBtn").style.borderColor = "";

    switch(select) {
        case 0:
            document.getElementById("colorBtn").style.color = "var(--colorDarkestBG)";
            // document.getElementById("colorBtn").style.fontWeight = "bold";
            document.getElementById("colorBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("colorBtn").style.borderColor = "var(--colorDarkestBG)";
            break;
        case 1:
            document.getElementById("sketchesBtn").style.color = "var(--colorDarkestBG)";
            // document.getElementById("sketchesBtn").style.fontWeight = "bold";
            document.getElementById("sketchesBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("sketchesBtn").style.borderColor = "var(--colorDarkestBG)";
            break;
        case 2:
            document.getElementById("comicsBtn").style.color = "var(--colorDarkestBG)";
            // document.getElementById("comicsBtn").style.fontWeight = "bold";
            document.getElementById("comicsBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("comicsBtn").style.borderColor = "var(--colorDarkestBG)";
            break;    
        default:
            document.getElementById("colorBtn").style.color = "var(--colorDarkestBG)";
            // document.getElementById("colorBtn").style.fontWeight = "bold";
            document.getElementById("colorBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("colorBtn").style.borderColor = "var(--colorDarkestBG)";
            break;  
    }

    // if(colorBtn_pressed){
    //     document.getElementById("colorBtn").style.color = "var(--colorDarkestBG)";
    //     document.getElementById("colorBtn").style.backgroundColor = "var(--colorLighter)";
    //     document.getElementById("colorBtn").style.borderColor = "var(--colorLighter)";
    //     sketchesBtn_pressed = false;
    //     comicsBtn_pressed = false;
    // }
    // if(sketchesBtn_pressed){
    //     document.getElementById("sketchesBtn").style.color = "var(--colorDarkestBG)";
    //     document.getElementById("sketchesBtn").style.backgroundColor = "var(--colorLighter)";
    //     document.getElementById("sketchesBtn").style.borderColor = "var(--colorLighter)";
    //     colorBtn_pressed = false;
    //     comicsBtn_pressed = false;
    // }
    // if(comicsBtn_pressed){
    //     document.getElementById("comicsBtn").style.color = "var(--colorDarkestBG)";
    //     document.getElementById("comicsBtn").style.backgroundColor = "var(--colorLighter)";
    //     document.getElementById("comicsBtn").style.borderColor = "var(--colorLighter)";
    //     colorBtn_pressed = false;
    //     sketchesBtn_pressed = false;
    // }
}

gallerySelection();
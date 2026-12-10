
const art = [
    ["/private/colorArt/canvasPR.jpeg", "cute", "Gifted this one to my Aunt. My mom says the \"sun shining through the leaves\" effect looks weird tho."],
    // ["/private/colorArt/canvasRocket.jpeg", "neutral"],
    // ["/private/colorArt/canvasBunny.jpeg", "cute"],
    // ["/private/colorArt/wallpaperRoom.png", "neutral"],
    ["/private/gifs/Untitled_Artwork(4).GIF", ["cute","animated"], "los gatitos ~ (full animation on my instagram)"],
    ["/private/gifs/butterflies.GIF", ["cute","animated"], "los gatitos ~ (full animation on my instagram) 2"],
    ["/private/colorArt/stickerFace.PNG", "cute", "There's 2 more of this sticker girly on \"sketches\" that I never finished..."],
    // ["/private/gifs/Untitled_Artwork(5).GIF", "animated"],
    // ["/private/gifs/together.GIF", "animated"],
    ["/private/colorArt/gorgeousPurple.PNG", ["neutral","cute"], "So pretty!"],
    ["/private/gifs/sadGirl.GIF", ["creepy","animated"], "Really melancholic..."],
    ["/private/colorArt/fallingGirl.PNG", "neutral", "I don't remember the context, but it's so interesting."],
    ["/private/colorArt/colorfulDude.PNG", "neutral", "I just like drawing faces lol"],
    ["/private/colorArt/bathroomGirl.JPG", "neutral", "(Current iPad homescreen)"],
    // ["/private/gifs/sadGirl2.GIF", "creepy"],
    ["/private/colorArt/stayDown.JPG", "creepy", "Made this one when I was BigSad :("],
    ["/private/colorArt/vanityLashes.PNG", "cute", "So chic!"],
    // ["/private/colorArt/canvas3bunnies.jpeg", "cute"],
    ["/private/colorArt/fairyFlowers.PNG", "cute", "I love this one sm"],
    ["/private/colorArt/fairyPurple.JPG", "cute", "Reminds me of one of my aunts upon closer inspection..."],
    ["/private/colorArt/canvas2creepy.jpeg", "creepy", "I think I have yet to sell either of these."],
    ["/private/colorArt/canvasTiger.JPG", "cute", "Not sure if I sold this one already..."],
    // ["/private/colorArt/canvasBori.JPG", "cute"],
    // ["/private/colorArt/canvasJackalope.JPG", "cute"],
    ["/private/gifs/Untitled_Artwork(3).GIF", ["neutral","animated"], "LOVE this animation  (full animation on my instagram)"],
    ["/private/gifs/Untitled_Artwork.GIF", ["creepy","animated"], "Love intense gazes (full animation on my instagram)"],
    ["/private/gifs/Untitled_Artwork(1).GIF", ["neutral","animated"], "Swim swim ~ fly fly (full animation on my instagram)"],
    ["/private/gifs/Untitled_Artwork(2).GIF", ["neutral","animated"], "Bittersweet (full animation on my instagram)"],
    ["/private/gifs/Untitled_Artwork(6).GIF", ["creepy","animated"], "I love creepy vibes in bright colors (full animation on my instagram)"],
    // ["/private/colorArt/fancyIDpic.png", "cute"],
    ["/private/colorArt/crazySuitDude.PNG", "creepy", "Made glow-in-the-dark keychains with this one!"],
    ["/private/colorArt/randomApoc.JPG", ["creepy","ocs"], "Concept art for comic about an apocalypse where stuff get weird!"],
    ["/private/colorArt/teethDude.JPG", ["neutral","ocs"], "I drew him the most after the MC. Character from my game project. (OC)"],
    ["/private/colorArt/knifeCat.JPG", "cute", ""],
    ["/private/colorArt/dinerHead.JPG", ["neutral","ocs"], "Concept art of one of my game projects"],
    ["/private/colorArt/starGirl.JPG", "cute", "She's so bright!!"],
    ["/private/colorArt/cloudSmile.JPG", ["cute","ocs"], "My favorite OC of YC apparently, cause I drew him the most. (OC)"],
    ["/private/colorArt/cloudBlood.JPG", ["creepy","ocs"], "He was named Cloud, no clue if that's gonna stay canon. (OC)"],
    ["/private/colorArt/magicalPen.JPG", "cute", "Never posted this one before. It was my iPad's lockscreen for a looooong time."],
    ["/private/colorArt/robotGirl.PNG", ["creepy","ocs"], "I love her concept sm, I hope I can tell her story someday. (OC)"],
    ["/private/colorArt/coupleTech.jpg", ["neutral","ocs"], "A couple part of the \"Yandere Club\" comic idea. (OCs)"],
    ["/private/colorArt/ycBloody.JPG", ["creepy","ocs"], "Another couple part of the \"Yandere Club\" comic idea. (OCs)"],
    ["/private/colorArt/colorFace.jpg",  ["creepy","cute"], "Didn't know whether this one was cute or creepy, so I just classified it as both."],
];
const sketches = [
    ["/private/sketches/firefighter.jpeg", "neutral",""],
    ["/private/sketches/practice.jpg", "neutral","I tend to look up stuff on Pinterest and sketch them for practice."],
    ["/private/sketches/runaway.PNG", "cute","Looks like a comic cover!"],
    ["/private/sketches/stickerFace2.PNG", "cute","One of two girlies that should've been completed long ago."],
    ["/private/sketches/stickerSk1.PNG", "cute","The other girly that should've been completed long ago"],
    ["/private/sketches/practiceHair.jpeg", "neutral","Loved this hair from a pinterest tutorial. I think I followed it pretty well!"],
    ["/private/sketches/practicingHeads.jpeg", "neutral","More practice."],
    ["/private/sketches/snakeSk.jpeg", "creepy","Concept for an old idea, might still use ngl"],
    ["/private/sketches/mushroom.jpeg", "cute","Bunch of stuff from Pinterest I sketched for practice."],
    ["/private/sketches/characterPink.PNG", ["cute","ocs"],"This character is one of my faves from my game project. Put this on Sketches, cause I feel it's still lacking in something-something."],
    // ["/private/sketches/creepyGuy.PNG", "creepy"],
    ["/private/sketches/kidDrawing.PNG", "cute","lol. I wanted to make something child-like."],
    ["/private/sketches/headsPractice.JPG","neutral","Expression practice?"],
    ["/private/sketches/headsCool.JPG", ["neutral","cute"],""],
    ["/private/sketches/posesHeads.PNG", ["neutral","cute"],"funky~"],
    ["/private/sketches/magg.PNG",["neutral","creepy"],"Supposed to be a magical girl with a sword popping out from her chest..."],
    ["/private/sketches/potoFA.jpg", ["neutral","fanart"],"Listened to \"The Phantom of the Opera at the Royal Albert Hall (2011)\" for MONTHS while driving to college."],
    ["/private/sketches/hadestownFA.jpg", ["neutral","fanart"],"Based on Patrick Page. I'm a fan of that man's voice!"],
    ["/private/sketches/sketc.jpg", ["neutral","fanart"],"\"Meant to be yours\" from the Heathers musical is soooo good!"],
    // ["/private/sketches/architecture.JPG", "neutral"],
    // ["/private/sketches/girlArch.jpeg", "neutral"],
    ["/private/sketches/travelSk2.JPG", "neutral","Made this one while eating at a restaurant in Italy."],
    ["/private/sketches/travelSk.JPG", ["neutral","cute"], "Made this one while visiting Italy too."],
    ["/private/sketches/characterMan.PNG", ["neutral","ocs"],"I love rugged-handsome characters."],
    ["/private/sketches/prettyFace.PNG", ["cute","ocs"],"Never finished this one, but MC looks GORGEOUS!"],
    // ["/private/sketches/facesSk.PNG", "neutral"],
    ["/private/sketches/characterSoldier.jpg", ["neutral","ocs"],"Male character concept from game project."],
    ["/private/sketches/characterWoman.jpg", ["neutral","ocs"],"Female character concept from game project."],
    ["/private/sketches/charactersYC.JPG", ["neutral","ocs"],"All my \"Yandere Club\" characters. I draw them in different styles every single time lol."],
    ["/private/sketches/6BDFEF09-E3B4-45E7-B673-EAD7086E2900.JPG", ["creepy","ocs"],"I have so many sketches from these OCs that were supposed to ba animated."],
    // ["/private/sketches/clownGirl.JPG", "creepy"],
    ["/private/gifs/girlFace.GIF",  ["animated","neutral","ocs"],"~ Blink Blink ~ I really like this one!"],
    ["/private/sketches/boyFace.JPG", ["cute","ocs"],"That mouth is so well done... I should practice more."],
    ["/private/sketches/practiceEyes2.JPG", "neutral",""],
    ["/private/sketches/characterBoy.jpg",  ["neutral","creepy","ocs"],"Isn't he kinda creepy? I really like cute-dangerous characters!"],
    ["/private/sketches/91F44CD2-BF48-43BA-9CF2-82B47E58C433.JPG", ["cute","ocs"],"Need to practice muscles, but the plushies look so soft and cute!"],
    ["/private/sketches/happyBoy.JPG", ["cute","ocs"],"Teeth? Great. Eyes? Shining. Hands? Popping. OC? Doing great sweetie."],
    ["/private/sketches/characterGirl2YC.jpg", ["cute","ocs"],"I LOVE her face, she's so gal-coded."],
    ["/private/sketches/fighterYC.JPG", ["neutral","ocs"],"Female boxers are so cool imo."],
    ["/private/sketches/1046667E-A417-4B1C-B1BA-15430401F3B9.JPG", "neutral",""],
    ["/private/sketches/practiceEyes.jpg", "neutral",""],
    ["/private/sketches/D17C3526-0028-4F00-9528-E8FF129B3E3C.jpg", "neutral",""],
    ["/private/sketches/coldGirl.JPG", "cute",""],
    ["/private/sketches/4824EDE8-B216-4317-8CB5-C82FD9198E22.JPG", "cute",""],
    ["/private/sketches/822BF008-1AC2-43A4-92E4-3FFE816E6513.JPG", "cute",""],
    ["/private/sketches/F36CCC5B-32BA-4E94-8CB0-5DEB6B80F061.JPG", "cute",""],
];
const comics = [
    ["/private/comics/queenOfNowhere/comicFace.JPG", "ongoing", "Queen of Nowhere"],    
    ["/private/comics/cuteDoggie.JPG", "oneShot", "none"],
];
const comicPages = [
    //Queen of Nothing
    ["/private/comics/queenOfNowhere/comicFace.JPG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage2.JPG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage7.PNG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage4.PNG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage8.PNG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage6.PNG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage5.PNG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage.PNG", "Queen of Nowhere"],
    ["/private/comics/queenOfNowhere/comicPage3.PNG", "Queen of Nowhere"],
    
    //oneShots
    ["/private/comics/cuteDoggie.JPG", "none"],
]


const gallery = document.getElementById("gallery");
const artFocus = document.getElementById("artFocus");
const artInFocus = document.getElementById("artInFocus");
const comicFocus = document.getElementById("comicFocus");
const comicInFocus = document.getElementById("comicInFocus");

async function displayArt(vibe = "all") {

    gallery.innerHTML = "";

    currentArt = art.filter(file =>
        vibe === "all" || file[1].includes(vibe)
    );

    currentArt.forEach((file, index) => {
        const img = document.createElement("img");

        img.src = file[0];
        img.loading = "lazy";
        img.style.cursor = "pointer";

        img.addEventListener("click", () => {
            openArt(index);
            // document.getElementById("artComment").innerText = currentArt[index][2];
        });


        gallery.appendChild(img);
    });


    // const comments = currentArt
    // .map(file => file[2])
    // .filter(comment => comment !== "");

    // document.getElementById("artComment").innerText = comments.join("\n");

    ///////////////////////

    document.querySelectorAll("#gallery img").forEach(img => {
        img.style.height = "";
        img.style.width = "";
    });
    document.getElementById("gallery").style.gridTemplateColumns = "";
    document.getElementById("gallery").style.gap = "";
    document.getElementById("artOptions").style.margin = "";
    
    document.getElementById("comicFilters").style.display = "none";
    document.getElementById("artFilters").style.display = "inline";
}

async function displaySketches(vibe = "all") {
    gallery.innerHTML = "";

    currentArt = sketches.filter(file =>
        vibe === "all" || file[1].includes(vibe)
    );

    currentArt.forEach((file, index) => {
        const img = document.createElement("img");

        img.src = file[0];
        img.loading = "lazy";
        img.style.cursor = "pointer";

        img.addEventListener("click", () => {
            openArt(index);
        });

        gallery.appendChild(img);
    });

    document.querySelectorAll("#gallery img").forEach(img => {
        img.style.height = "100%";
        img.style.width = "";
    });
    document.getElementById("gallery").style.gridTemplateColumns = "14vw 14vw 14vw 14vw 14vw 14vw";
    document.getElementById("gallery").style.gap = "27.5px";
    document.getElementById("artOptions").style.margin = "0 5.43vw 0";

    if(window.innerWidth <= 820){
        document.getElementById("gallery").style.gridTemplateColumns = ""; 
        document.getElementById("gallery").style.gap = "";
        document.getElementById("artOptions").style.margin = "";       
    }

    document.getElementById("comicFilters").style.display = "none";
    document.getElementById("artFilters").style.display = "inline";
}

function openArt(index) {
    currentIndex = index;

    artFocus.style.display = "grid";
    artInFocus.innerHTML = "";

    const img = document.createElement("img");
    img.src = currentArt[currentIndex][0];
    if(document.getElementById("checkComments").checked){
        // document.getElementById("artComment").style.visibility = "visible";
        document.getElementById("artComment").innerText = currentArt[index][2];
    }
    else{
        document.getElementById("artComment").innerText = "";
        // document.getElementById("artComment").style.visibility = "hidden";
    }

    artInFocus.appendChild(img);
}
function nextArt() {
    currentIndex = (currentIndex + 1) % currentArt.length;
    openArt(currentIndex);
}
function prevArt() {
    currentIndex =
        (currentIndex - 1 + currentArt.length) % currentArt.length;

    openArt(currentIndex);
}
function closeArt() {
    artFocus.style.display = "none";
    artInFocus.innerHTML = "";
}

document.getElementById("nextArt").addEventListener("click", nextArt);
document.getElementById("prevArt").addEventListener("click", prevArt);
document.getElementById("closeFocus").addEventListener("click", closeArt);

document.getElementById("closeFocus").addEventListener("click", () => {
    document.getElementById("artFocus").style.display = "none";
});



async function displayComics(type = "all") {
    gallery.innerHTML = "";

    comics.forEach((file, index) => {

        if (type !== "all" && !type.includes(file[1])) {
            return;
        }

        const img = document.createElement("img");

        img.src = file[0];
        img.loading = "lazy";

        img.addEventListener("click", () => {
            openComic(file[2]);
        });

        gallery.appendChild(img);
    });


    document.querySelectorAll("#gallery img").forEach(img => {
        img.style.height = "100%";
        // img.style.width = "91.08vw";
        img.style.width = "";
    });
    document.getElementById("gallery").style.gridTemplateColumns = "";
    document.getElementById("gallery").style.gap = "";
    document.getElementById("artOptions").style.margin = "0 5vw 0";

    document.getElementById("comicFilters").style.display = "inline";
    document.getElementById("artFilters").style.display = "none";
}

function openComic(comicName) {


    currentComicPages = comicPages.filter(page => page[1] === comicName);

    if (currentComicPages.length === 0) return;

    currentIndex = 0;
    artFocus.style.display = "none";
    comicFocus.style.display = "grid";
    

    showComicPages();
}
function showComicPages() {

    document.getElementById("comicPageNum").textContent = (currentIndex + 1 )+ " / " + currentComicPages.length;

    comicInFocus.innerHTML = "";

    const img = document.createElement("img");

    img.src = currentComicPages[currentIndex][0];
    img.loading = "lazy";

    comicInFocus.appendChild(img);

    document.getElementById("prevComic").disabled = currentIndex === 0;

    document.getElementById("nextComic").disabled = currentIndex === currentComicPages.length - 1;
}
function nextPage() {

    if (currentIndex < currentComicPages.length - 1) {
        currentIndex++;
        showComicPages();
    }
}
function prevPage() {

    if (currentIndex > 0) {
        currentIndex--;
        showComicPages();
    }
}
function closeComic() {

    comicFocus.style.display = "none";
    comicInFocus.innerHTML = "";
}
document.getElementById("nextComic").addEventListener("click", nextPage);
document.getElementById("prevComic").addEventListener("click", prevPage);
document.getElementById("closeFocusComic").addEventListener("click", closeComic);


document.getElementById("colorBtn").addEventListener("click", () => {
    displayArt();
});
document.getElementById("sketchesBtn").addEventListener("click", () => {
    displaySketches();
});
document.getElementById("comicsBtn").addEventListener("click", () => {
    displayComics();
});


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
            document.getElementById("colorBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("colorBtn").style.borderColor = "var(--colorDarkestBG)";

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
            document.getElementById("animated").addEventListener("click", () => {
                displayArt("animated");
            });
            document.getElementById("ocs").addEventListener("click", () => {
                displayArt("ocs");
            });
            // change this bottom one when art has fanart ig
            document.getElementById("fanart").addEventListener("click", () => {
                displaySketches("fanart");
            });

            break;
        case 1:
            document.getElementById("sketchesBtn").style.color = "var(--colorDarkestBG)";
            document.getElementById("sketchesBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("sketchesBtn").style.borderColor = "var(--colorDarkestBG)";

            document.getElementById("all").addEventListener("click", () => {
                displaySketches("all");
            });
            document.getElementById("cute").addEventListener("click", () => {
                displaySketches("cute");
            });
            document.getElementById("neutral").addEventListener("click", () => {
                displaySketches("neutral");
            });
            document.getElementById("creepy").addEventListener("click", () => {
                displaySketches("creepy");
            });
            document.getElementById("animated").addEventListener("click", () => {
                displaySketches("animated");
            });
            document.getElementById("ocs").addEventListener("click", () => {
                displaySketches("ocs");
            });
            document.getElementById("fanart").addEventListener("click", () => {
                displaySketches("fanart");
            });

            break;
        case 2:
                
            displayComics();

            document.getElementById("comicsBtn").style.color = "var(--colorDarkestBG)";
            document.getElementById("comicsBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("comicsBtn").style.borderColor = "var(--colorDarkestBG)";

            document.getElementById("allComics").addEventListener("click", () => {
                displayComics("all");
            });
            document.getElementById("completed").addEventListener("click", () => {
                displayComics(["completed", "oneShot"]);
            });
            document.getElementById("ongoing").addEventListener("click", () => {
                displayComics("ongoing");
            });
            document.getElementById("oneShot").addEventListener("click", () => {
                displayComics("oneShot");
            });

            break;    
        default:
            document.getElementById("colorBtn").style.color = "var(--colorDarkestBG)";
            document.getElementById("colorBtn").style.backgroundColor = "var(--colorLighter)";
            document.getElementById("colorBtn").style.borderColor = "var(--colorDarkestBG)";
            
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
            document.getElementById("animated").addEventListener("click", () => {
                displayArt("animated");
            });

            break;  
    }
}

// displayArt();
// gallerySelection();

// document.querySelector("body").addEventListener('click', async () => { 
//     if ((artFocus.style.display == "grid")){
//         artFocus.style.display = "none";
//     }
// })

// document.querySelector("body").addEventListener('click', async () => { 
//     document.getElementById("artFocus").style.display = "none";
// });

document.querySelector(".tabs").addEventListener('click', async () => { 
    document.getElementById("artFocus").style.display = "none";
});

document.getElementById("topPage").addEventListener('click', async () => { 
    // window.scrollTo(0, 0);
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
    })
})

//collabWorks
const files = [
    ["beach", "Anonymous", "/docs/collabs/jianon_aa0002_movingSand.txt"], //2026.dec.03
    ["hospital", "Grigory Ivanov", "/docs/collabs/jih_aa0001_strangeHappenings.txt"], //2026.nov.21
];


async function navFiles(index = 0, filterChoice = 0, subChoice = 0, isAll = true) {

    const content = document.getElementById("contentPdf");

    if (index == null) index = 0;

    var y;
    var chosenFiles;

    if (isAll){
        chosenFiles = files;

        document.getElementById("filterName").textContent = "@@@@@@@@@@@@@@@@@";

        //buttons
        navNumbers.innerHTML = "";

        if (window.innerWidth > 820){     
            chosenFiles.forEach((file, i) => {
                const button = document.createElement("button");

                button.innerText = `${i + 1}`;
                button.onclick = () => navFiles(i, filterChoice, subChoice, isAll);

                navNumbers.appendChild(button);
            });
        }

        // buttonFiles(chosenFiles);
        // document.getElementById("navNumbers").style.display = "inline";        
    }
    else{

        switch(filterChoice) {
            case 0: //buildings
                switch(subChoice) {
                    case 0: 
                        y = "hospital";  
                        break;
                    case 1: 
                        y = "beach";  
                        break;                
                }
                break;
                
            case 1: //names
                switch(subChoice) {
                    case 0: 
                        y = "Grigory Ivanov";  
                        break;
                    case 1: 
                        y = "Anonymous";  
                        break;                
                }
                break;        
        }

        chosenFiles = files.filter(file => file[filterChoice] === y);

        document.getElementById("filterName").textContent = "REPORTS @ —  " + y.toUpperCase();

        //buttons   
        navNumbers.innerHTML = "";

        if (window.innerWidth > 820){
            chosenFiles.forEach((file, i) => {
                const button = document.createElement("button");

                button.innerText = `${i + 1}`;
                button.onclick = () => navFiles(i, filterChoice, subChoice, isAll);

                navNumbers.appendChild(button);
            });    
        }
    }

    const [type, name, path] = chosenFiles[index];

    const response = await fetch(path);

    const text = await response.text();

    content.innerText = text;

    
    //buttons
    // chosenFiles.forEach((file, index) => {
    //     const button = document.createElement("button");

    //     button.innerText = `${index + 1}`;
    //     button.onclick = () => navFiles(index);

    //     document.getElementById("navNumbers").appendChild(button);
    // });


    if (index > 0) document.getElementById("topFile").onclick = () => navFiles(0, filterChoice, subChoice, isAll);

    if (index > 0) document.getElementById("prevFile").onclick = () => navFiles(index - 1, filterChoice, subChoice, isAll);   

    if (index < files.length - 1) document.getElementById("nextFile").onclick = () => navFiles(index + 1, filterChoice, subChoice, isAll);
    
    if (index < files.length - 1) document.getElementById("lastFile").onclick = () => navFiles(chosenFiles.length - 1, filterChoice, subChoice, isAll);
    
    document.getElementById("randomFiles").onclick = () => {

        let maxF = chosenFiles.length - 1;

        if (maxF < 0) return;

        let rand = Math.floor(Math.random() * (maxF + 1));
        
        if (index != rand){
            navFiles(rand, filterChoice, subChoice, isAll);
            // alert(rand);
        }

    };
}

// files.forEach((file, index) => {
//     const button = document.createElement("button");

//     button.innerText = `${index + 1}`;
//     button.onclick = () => navFiles(index);

//     document.getElementById("navNumbers").appendChild(button);
// });

function noFiles(){
    document.getElementById("contentPdf").textContent = "Awaiting reports... Witnesses to strange happenings in this location are asked to CREATE REPORT.";
    document.getElementById("filterName").textContent = "NO FILES FOUND";    
    navNumbers.innerHTML = "";
}

////////////////////////

//personalWorks
const shorts = [
    ["/docs/stories/nothingYet.txt", "Nothing Yet","xx/xx/xx"],
    // ["/docs/stories/shorts/giraffe.txt", "Giraffe","12/07/22"],
];
const poetry = [
    // ["/docs/stories/nothingYet.txt", "Nothing Yet", "xx/xx/xx"],
    ["/docs/stories/poetry/addiction.txt", "Addiction", "05/19/25"],
    ["/docs/stories/poetry/metalBirds.txt", "Metal Birds", "08/08/24"],
    ["/docs/stories/poetry/twoWorlds.txt", "Two Worlds", "11/29/23"],
    ["/docs/stories/poetry/coffeeColoredEyes.txt", "Coffee Colored Eyes", "18/04/22"],
    ["/docs/stories/poetry/toLove.txt", "To Love", "18/04/22"],
    ["/docs/stories/poetry/sun.txt", "Sun", "31/03/21"],
    ["/docs/stories/poetry/theGlassLady.txt", "The Glass Lady", "17/03/21"],
];
const novels = [
    ["/docs/stories/nothingYet.txt", "Nothing Yet", "xx/xx/xx"]
];


async function navStories(index = 0, whichStory = 0) {

    switch(whichStory){
        case 0:            
            stories = shorts;
            document.getElementById("myStories").style.lineHeight = ""; 
            document.getElementById("myStories").style.padding = ""; 
            document.getElementById("myStories").style.textAlign = ""; 
            break;
        case 1:            
            stories = poetry;
            // document.getElementById("myStories").style.padding = "8vh 0 1vh"; 
            document.getElementById("myStories").style.textAlign = "center"; 
            document.getElementById("myStories").style.lineHeight = "2"; 
            break;
        case 2:            
            stories = novels;
            document.getElementById("myStories").style.lineHeight = ""; 
            document.getElementById("myStories").style.padding = ""; 
            document.getElementById("myStories").style.textAlign = ""; 
            break;
    }

    
    const content = document.getElementById("myStories");

    const [path, title, date] = stories[index];
    const response = await fetch(path);
    const text = await response.text();

    if (index == null) {
        navStories(0, 0);
    } else{        
        content.innerText = text;  
        document.getElementById("storyTitle").textContent = title;  
        document.getElementById("storyDate").textContent = date;  
    }
}

navFiles();
navStories();

////////////////////////////////////

function collabFont() {

    backToAll();

    //text, titles
    document.getElementById("contentTopic").textContent = "Juniper Archives";     
    document.getElementById("contentTitle").textContent = "Community Fiction";  

    document.getElementById("storyBody").style.fontFamily = "";
    document.getElementById("contentTopic").style.display = "block";
    document.getElementById("contentTopic").style.fontFamily = "";
    document.getElementById("contentTopic").style.fontSize = "";
    document.getElementById("contentTopic").style.textAlign = "";
    document.getElementById("contentTopic").style.letterSpacing = "";

    document.getElementById("storyTitle").style.display = "none";
    document.getElementById("storyDate").style.display = "none";
    document.getElementById("mediaReviews").style.display = "none";
    document.getElementById("mediaOptions").style.display = "none";
    document.getElementById("mediaContent").style.display = "none"; 

    //elements
    document.getElementById("collaborativeWorks").style.display = "block"; 
    document.getElementById("navButtonsColab").style.display = "grid"; 
    document.getElementById("colabContent").style.display = "block"; 
    document.getElementById("contentTitle").style.display = ""; 
    document.getElementById("contentMatter").style.minHeight = ""; 
    document.getElementById("contentMatter").style.height = ""; 
    document.getElementById("contentMatter").style.width = ""; 
    document.getElementById("contentMatter").style.marginBottom = ""; 
    document.getElementById("myStories").style.display = "none"; 
    document.getElementById("myStoriesContent").style.display = "none"; 
    document.getElementById("expandStories").style.display = "none"; 
    document.getElementById("topPage").style.display = "none"; 
    document.querySelector(".tabs").style.background = "";
    document.querySelector(".tabs").style.backgroundImage = "";
    document.getElementById("communityBtnMobile").style.display = "none"; 
    
    //radius
    document.querySelectorAll('button').forEach(button => {
        button.style.borderRadius = "";
    });
    
    document.getElementById("optionContent").style.borderRadius = "";
    document.getElementById("contentMatter").style.borderRadius = "";
    document.getElementById("compartment").style.borderRadius = "";
    
    document.getElementById("optionContent").style.height = "";
    document.getElementById("compartment").style.height = "";

    document.getElementById("contentMatter").style.marginRight = "";
    document.getElementById("contentMatter").style.marginLeft = "";

    document.getElementById("optionContent").style.position = "";
    document.getElementById("optionContent").style.right = "";
    
    document.getElementById("compartment").style.position = "";
    document.getElementById("compartment").style.left = "";


    // BG images
    document.getElementById("compartment").style.backgroundImage = ""; 
    document.getElementById("compartment").style.backgroundSize = ""; 
    document.getElementById("optionContent").style.backgroundImage = ""; 
    document.getElementById("optionContent").style.backgroundSize = ""; 
    
    //root colors
    document.querySelector(':root').style.setProperty('--colorWhite', '');
    
    document.querySelector(':root').style.setProperty('--colorLight', '');
    document.querySelector(':root').style.setProperty('--colorLighter', '');
    document.querySelector(':root').style.setProperty('--colorMediumLight', '');
    document.querySelector(':root').style.setProperty('--colorLightBG', '');
    document.querySelector(':root').style.setProperty('--colorLighterBG', '');
    document.querySelector(':root').style.setProperty('--colorMain', '');
    document.querySelector(':root').style.setProperty('--colorMedium', '');
    document.querySelector(':root').style.setProperty('--colorMediumDark', '');
    document.querySelector(':root').style.setProperty('--colorDark', '');
    
    document.querySelector(':root').style.setProperty('--colorContent', '');   
    document.querySelector(':root').style.setProperty('--colorContentText', '');   

    document.querySelector(':root').style.setProperty('--colorAccent', '');   
}
function pWorksFont() {

    backToAll();


    //text, titles
    document.getElementById("storyBody").style.fontFamily = "Metamorphous";    
    document.getElementById("contentTopic").style.display = "none";
    document.getElementById("storyTitle").style.display = "block";
    document.getElementById("storyDate").style.display = "block";
    document.getElementById("mediaReviews").style.display = "none";
    document.getElementById("mediaOptions").style.display = "none";
    document.getElementById("mediaContent").style.display = "none"; 

    //elements    
    document.getElementById("topPage").style.marginTop = "0"; 
    document.getElementById("collaborativeWorks").style.display = "none"; 
    document.getElementById("navButtonsColab").style.display = "none"; 
    document.getElementById("colabContent").style.display = "none"; 
    document.getElementById("contentTitle").style.display = "none"; 
    // document.getElementById("contentMatter").style.minHeight = "75vh"; 
    document.getElementById("contentMatter").style.height = "fit-content"; 
    // document.getElementById("contentMatter").style.width = "50vw"; 
    // document.getElementById("contentMatter").style.marginBottom = "4vw"; 
    document.getElementById("myStories").style.display = "block"; 
    // document.getElementById("myStoriesContent").style.display = "block";     
    if (window.innerWidth > 820){
        document.getElementById("contentMatter").style.minHeight = "fit-content"; 
        // document.getElementById("contentMatter").style.height = "fit-content"; 
        document.getElementById("contentMatter").style.width = "50vw"; 
        document.getElementById("contentMatter").style.marginBottom = "4vw"; 
        document.getElementById("myStoriesContent").style.display = "block"; 

        document.getElementById("expandStories").style.display = "grid"; 
    }
    if (window.innerWidth <= 820) {       
        // document.getElementById("myStoriesContent").style.overflowY = "scroll"; 
        document.getElementById("contentMatter").style.minHeight = "80vh";  
        document.getElementById("communityBtnMobile").style.display = "block"; 
    }
    document.getElementById("topPage").style.display = "grid"; 
    document.querySelector(".tabs").style.background = "var(--colorLighter)";
    document.querySelector(".tabs").style.backgroundImage = "url(https://media1.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NnN2MDk1dXNkeHE3N2ZjeW44b2ozbW03NDZoaGs3amZmbGUwcHJ3NSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/j4lI50Qjt1YW0ySy6s/100.webp)";

    
    //radius
    document.querySelectorAll('button').forEach(button => {
        button.style.borderRadius = "";
    });
    
    document.getElementById("optionContent").style.borderRadius = "";
    document.getElementById("contentMatter").style.borderRadius = "";
    document.getElementById("compartment").style.borderRadius = "";
    
    // document.getElementById("contentMatter").style.marginRight = "15vh";
    // document.getElementById("contentMatter").style.marginLeft = "42vh";

    // document.getElementById("optionContent").style.position = "fixed";
    // document.getElementById("optionContent").style.right = "2vh";

    // document.getElementById("compartment").style.position = "fixed";
    // document.getElementById("compartment").style.left = "2vh";

    document.getElementById("optionContent").style.height = "";
    document.getElementById("compartment").style.height = "";

    document.getElementById("contentMatter").style.marginRight = "";
    document.getElementById("contentMatter").style.marginLeft = "";

    document.getElementById("optionContent").style.position = "";
    document.getElementById("optionContent").style.right = "";

    document.getElementById("compartment").style.position = "";
    document.getElementById("compartment").style.left = "";


    // BG images
    document.getElementById("compartment").style.backgroundImage = "repeating-linear-gradient(to right, var(--colorLighter) 0, var(--colorLighter) 5px, transparent 5px, transparent 10px), linear-gradient(to bottom, var(--colorMediumLight) 1px, transparent 1px)"; 
    document.getElementById("compartment").style.backgroundSize = " 100% 100%, 100% 25px"; 
    document.getElementById("optionContent").style.backgroundImage = "repeating-linear-gradient(to right, var(--colorLighter) 0, var(--colorLighter) 5px, transparent 5px, transparent 10px), linear-gradient(to bottom, var(--colorMediumLight) 1px, transparent 1px)"; 
    document.getElementById("optionContent").style.backgroundSize = " 100% 100%, 100% 25px"; 
    
    //root colors
    document.querySelector(':root').style.setProperty('--colorWhite', '#fffafc');
    
    document.querySelector(':root').style.setProperty('--colorLight', '#e4d8c3');
    document.querySelector(':root').style.setProperty('--colorLighter', '#e8ddcb');
    document.querySelector(':root').style.setProperty('--colorMediumLight', '#cdb380');
    document.querySelector(':root').style.setProperty('--colorLightBG', 'rgb(135, 84, 84)');
    document.querySelector(':root').style.setProperty('--colorLighterBG', 'rgb(128, 78, 78)');
    document.querySelector(':root').style.setProperty('--colorMain', 'rgb(156, 102, 102)');
    document.querySelector(':root').style.setProperty('--colorMedium', 'rgb(147, 84, 84)');
    document.querySelector(':root').style.setProperty('--colorMediumDark', '#703941');
    document.querySelector(':root').style.setProperty('--colorDark', 'rgb(93, 49, 49)');
    
    document.querySelector(':root').style.setProperty('--colorContent', '#fff8edbe');   
    document.querySelector(':root').style.setProperty('--colorContentText', 'rgb(93, 49, 49)');   

    document.querySelector(':root').style.setProperty('--colorAccent', '#fffaff');   

}
function reviewsFont() {

    backToAll();

    //text, titles
    document.getElementById("contentTopic").textContent = "MEDIA REVIEWS";     
    document.getElementById("contentTitle").textContent = "";  

    // BG images
    document.getElementById("storyBody").style.fontFamily = "Sniglet";

    document.getElementById("contentTopic").style.display = "block";
    document.getElementById("contentTopic").style.fontFamily = "Audiowide";
    document.getElementById("contentTopic").style.fontSize = "26px";
    document.getElementById("contentTopic").style.textAlign = "center";
    document.getElementById("contentTopic").style.letterSpacing = "40px";

    document.getElementById("storyTitle").style.display = "none";
    document.getElementById("storyDate").style.display = "none";
    document.getElementById("mediaReviews").style.display = "block";
    document.getElementById("mediaOptions").style.display = "block";

    //elements
    // document.getElementById("topPage").style.marginTop = "5vh"; 
    document.getElementById("collaborativeWorks").style.display = "none"; 
    document.getElementById("navButtonsColab").style.display = "none"; 
    document.getElementById("colabContent").style.display = "none"; 
    document.getElementById("contentTitle").style.display = "none"; 
    document.getElementById("contentMatter").style.minHeight = "84vh"; 
    document.getElementById("contentMatter").style.height = "fit-content"; 
    document.getElementById("contentMatter").style.width = ""; 
    document.getElementById("contentMatter").style.marginBottom = ""; 
    document.getElementById("myStories").style.display = "none"; 
    document.getElementById("myStoriesContent").style.display = "none"; 
    document.getElementById("expandStories").style.display = "none"; 
    document.getElementById("topPage").style.display = "none"; 
    document.querySelector(".tabs").style.background = "transparent";
    document.querySelector(".tabs").style.backgroundImage = "url(https://media2.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZXRxaTF3ODRodDZ3dmRjcGxwZ3B5eHc0Nmh3dzdhMHFjMnp6bzVwYSZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/8F62ttKOw1FlXLn0QC/giphy.webp)";

    // radius
    document.querySelectorAll('button').forEach(button => {
        button.style.borderRadius = "10px";
    });

    document.getElementById("optionContent").style.borderRadius = "30px";
    document.getElementById("contentMatter").style.borderRadius = "30px";
    document.getElementById("compartment").style.borderRadius = "30px";
    
    document.getElementById("optionContent").style.height = "84vh";
    document.getElementById("compartment").style.height = "83.2vh";
    
    document.getElementById("contentMatter").style.marginRight = "15.4vh";
    document.getElementById("contentMatter").style.marginLeft = "13vh";

    document.getElementById("optionContent").style.position = "fixed";
    document.getElementById("optionContent").style.right = "2vh";

    document.getElementById("compartment").style.position = "fixed";
    document.getElementById("compartment").style.left = "2vh";


    if (window.innerWidth < 820){
        document.getElementById("contentMatter").style.marginRight = "0";
        document.getElementById("contentMatter").style.margin = "auto";
    }

    

    // BG images
    document.getElementById("compartment").style.backgroundImage = ""; 
    document.getElementById("compartment").style.backgroundSize = ""; 
    document.getElementById("optionContent").style.backgroundImage = ""; 
    document.getElementById("optionContent").style.backgroundSize = ""; 
    
    //root colors
    // document.querySelector(':root').style.setProperty('--colorWhite', '#fafaff');
    
    // document.querySelector(':root').style.setProperty('--colorLight', '#e7e7ff');
    // document.querySelector(':root').style.setProperty('--colorLighter', '#c4c4ff');
    // document.querySelector(':root').style.setProperty('--colorMediumLight', '#8f8fdc');
    // document.querySelector(':root').style.setProperty('--colorLightBG', '#12125a');
    // document.querySelector(':root').style.setProperty('--colorLighterBG', '#1f1f70');
    // document.querySelector(':root').style.setProperty('--colorMain', '#8d8deb');
    // document.querySelector(':root').style.setProperty('--colorMedium', '#6767ce');
    // document.querySelector(':root').style.setProperty('--colorMediumDark', '#4141a0');
    // document.querySelector(':root').style.setProperty('--colorDark', '#0c0c45');
    
    // document.querySelector(':root').style.setProperty('--colorContent', '#fafaff');   
    // document.querySelector(':root').style.setProperty('--colorContentText', '#1f1f70');   

    // document.querySelector(':root').style.setProperty('--colorAccent', '#fffaff'); 

    //root colors
    document.querySelector(':root').style.setProperty('--colorWhite', '#fafffb');
    
    document.querySelector(':root').style.setProperty('--colorLight', '#effff7');
    document.querySelector(':root').style.setProperty('--colorLighter', '#669f83');
    document.querySelector(':root').style.setProperty('--colorMediumLight', '#d4ffdc');
    document.querySelector(':root').style.setProperty('--colorLightBG', '#0d3516');
    document.querySelector(':root').style.setProperty('--colorLighterBG', '#143e1d');
    document.querySelector(':root').style.setProperty('--colorMain', '#2b684b');
    document.querySelector(':root').style.setProperty('--colorMedium', '#77be97');
    document.querySelector(':root').style.setProperty('--colorMediumDark', '#062c15');
    document.querySelector(':root').style.setProperty('--colorDark', '#22593f');
    
    document.querySelector(':root').style.setProperty('--colorContent', '#d4ffe5');   
    document.querySelector(':root').style.setProperty('--colorContentText', '#0d3520');   

    document.querySelector(':root').style.setProperty('--colorAccent', '#59d5da');  
}


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

document.getElementById("expandStories").addEventListener('click', async () => {   
    if(document.getElementById("contentMatter").style.width != "78vw"){
        document.getElementById("contentMatter").style.width = "78vw"; 
        document.getElementById("contentMatter").style.fontSize = "22px"; 
        document.getElementById("expandStories").textContent = "><";
        document.getElementById("myStories").style.padding = "0.5vh 7vw 2vh"; 
    }else{
        document.getElementById("contentMatter").style.width = "50vw"; 
        document.getElementById("contentMatter").style.fontSize = ""; 
        document.getElementById("expandStories").textContent = "<>";
        document.getElementById("myStories").style.padding = ""; 
    }
})

document.getElementById("topPage").addEventListener('click', async () => { 
    // window.scrollTo(0, 0);
    window.scrollTo({
        // top: 50,
        // left: 60,
        top: 0,
        left: 0,
        behavior: 'smooth'
    })
})


document.getElementById("createReportBtn").addEventListener('click', async () => {   
    if (document.getElementById("contentPdf").style.display != "none"){
        document.getElementById("contentPdf").style.display = "none";
        document.getElementById("optionContent").style.display = "none";
        document.getElementById("collaborativeWorks").style.height = "67vh"; 
        document.getElementById("collaborativeWorks").style.overflowY = "hidden"; 
        document.getElementById("contentMatter").style.width = "88.1vw"; 
        document.getElementById("contentTitle").style.fontSize = "12px";
        document.getElementById("formReport").style.display = "block";
        document.getElementById("createReportBtn").textContent = "— BACK —";
        document.getElementById("createReportBtn").style.textAlign = "center";
        // document.getElementById("createReportBtn").style.marginLeft = "-12vw";
        document.getElementById("createReportBtn").style.backgroundColor = "var(--colorMediumDark)";
        document.getElementById("filterName").style.visibility = "hidden";
        document.getElementById("navNumbers").style.visibility = "hidden";
        document.getElementById("randomFiles").style.visibility = "hidden";
        document.getElementById("topFile").style.visibility = "hidden";
        document.getElementById("prevFile").style.visibility = "hidden";
        document.getElementById("nextFile").style.visibility = "hidden";
        document.getElementById("lastFile").style.visibility = "hidden";
        document.getElementById("allFiles").style.visibility = "hidden";
    }
    else{
        document.getElementById("contentPdf").style.display = "";
        document.getElementById("optionContent").style.display = "";
        document.getElementById("collaborativeWorks").style.height = ""; 
        document.getElementById("collaborativeWorks").style.overflowY = ""; 
        document.getElementById("contentMatter").style.width = ""; 
        document.getElementById("contentTitle").style.fontSize = "";
        document.getElementById("formReport").style.display = "none";
        document.getElementById("createReportBtn").textContent = "CREATE REPORT";
        document.getElementById("createReportBtn").style.textAlign = "end";
        // document.getElementById("createReportBtn").style.marginLeft = "";
        document.getElementById("createReportBtn").style.backgroundColor = "";
        document.getElementById("filterName").style.visibility = "visible";
        document.getElementById("navNumbers").style.visibility = "visible";
        document.getElementById("randomFiles").style.visibility = "visible";
        document.getElementById("topFile").style.visibility = "visible";
        document.getElementById("prevFile").style.visibility = "visible";
        document.getElementById("nextFile").style.visibility = "visible";
        document.getElementById("lastFile").style.visibility = "visible";
        document.getElementById("allFiles").style.visibility = "visible";        
    }
});

// function formInfo(){
//     document.getElementById("formInfo").style.visibility = "hidden"
// }

// document.getElementById("formInfo").addEventListener('click', async () => { 

//     window.alert("hi");
// })

function artComics(){
    // gallerySelection(2);
    window.location.href = "/public/artPage.html";
}

function mediaSection(section = 0) {
    
    // document.getElementById("contentMatter").style.padding = "1vh 0.5vw 7.5vh";
    document.getElementById("contentMatter").style.marginBottom = "10vh";
    document.getElementById("topPage").style.marginTop = "12vh"; 
    document.getElementById("topPage").style.display = "block"; 

    document.getElementById("mediaChoices").style.display = "none";  
    document.getElementById("mediaContent").style.display = "grid";     
    document.getElementById("mediaOptionsContent").style.display = "grid";  
    document.getElementById("backBtnMedia").style.display = "block";  

    const mediaOption = document.getElementById("mediaOptionChoice");
    inQueue.innerHTML = "";
    reviewLinks.innerHTML = "";
    reviewImage.innerHTML = "";
    queueImage.innerHTML = "";

    var mediaQ;
    var mediaR;

    switch (section) {
        case 0: // Books
            mediaOption.style.backgroundImage = "url(https://media4.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YzdoMDQyamZhMXRpeHNlcDZwd3ZrZnY2NDd2ODIxNWN2Y3A0b2drbSZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/49rT83vImGrmKkMiMg/giphy.webp)";
            mediaQ = bookQ;
            mediaR = bookR;
            break;

        case 1: // Movies
            mediaOption.style.backgroundImage = "url(https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmpoanVzODQ2NXpnaXJ5dHZiMXc3NXhhMm0zMnh6cWp5OWNnamQ4ayZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/HSzEKkRNHUQQrmVA5V/giphy.webp)";
            mediaQ = moviesQ;
            mediaR = moviesR;
            break;

        case 2: // Musicals
            mediaOption.style.backgroundImage = "url(https://media1.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bmJid2Q1MG5pejE2dHA5dHpiZzJhbjZiNnU0dW14cW10cGMzeDNjaiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/l1TSG7JPiiKAwbR8px/giphy.webp)";
            mediaQ = musicalQ;
            mediaR = musicalR;
            break;

        case 3: // Comics
            mediaOption.style.backgroundImage = "url(https://media1.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MWZ4dmZoODJvNWpzaXl2ZHk2dXZrajBxY2I4YTU1NGowNGplYWZweiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/pL8MgnJN9OyWIAeF8P/giphy.webp)";
            mediaQ = comicsQ;
            mediaR = comicsR;
            break;

        case 4: // Games
            mediaOption.style.backgroundImage = "url(https://media2.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3YmM1eWNjNnBrNXF5NTNoNzQ5dWxpejBmY3dxOHlobGFzZTZueWhiaiZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/jgbx0QNbTZPQDbsxSx/200.webp)";
            mediaQ = gameQ;
            mediaR = gameR;
            break;

        case 5: // Shows
            mediaOption.style.backgroundImage = "url(https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGkxeDdkOHR6NjQwZTNoYmFyaW0wN3VvcmRyZDV6enFraml2NHZmZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/E187hGSW3GK7iV75ty/giphy.gif)";
            mediaQ = showQ;
            mediaR = showR;
            break;
    }
    
    mediaQ.forEach((file, i) => {
        const list = document.createElement("ul");

        list.innerText = `> ${file[0]}`;

        document.getElementById("inQueue").appendChild(list);

        const img = document.createElement("img");
        img.src = file[2];
        
        img.className = "rqImg";
        img.id = `queueImg${i}`;

        document.getElementById("queueImage").appendChild(img);
    });
    mediaR.forEach((file, i) => {
        const list = document.createElement("ul");

        list.innerText = `> ${file[0]}`;

        document.getElementById("reviewLinks").appendChild(list);

        const img = document.createElement("img");
        img.src = file[2];
        
        img.className = "rqImg";
        img.id = `reviewImg${i}`;

        document.getElementById("reviewImage").appendChild(img);

    });
}

const bookR = [
    ["The Hobbit", "by J.R.R.Tolkien", "https://dauntbooks.co.uk/wp-content/uploads/2021/09/9780261103344.jpg.webp"],
    ["The Chronicles of Narnia (I-VII)", "by C.S.Lewis", "https://koorong.com/cdn/shop/files/9780008752828_0.webp"],
    ["Howl's Moving Castle", "by D.W.Jones", "https://d9z6htgewkjtb.cloudfront.net/9780061478789.webp"],
    ["The Wormling (I-V)", "by J.B.Jenkins and C.Fabry", "https://www.eden.co.uk/images/500/9781414301570.webp"],
    ["Tulia y la tecla mágica", "by M.Baranda", "https://www.libreriavirgo.com.mx/imagenes/9789702/978970200989.webp"],
    ["Confidencias de un superhéroe", "by J.Alfonso Sandoval", "https://m.media-amazon.com/images/I/51907FD9J8L._AC_UF1000,1000_QL80_.jpg"],
];
const bookQ = [
    ["The Lord of the Rings (I-III)", "by J.R.R.Tolkien", "https://blackwells.co.uk/jacket/200x200/9780261103252.webp"],
    ["House of Leaves", "by M.Z.Danielewski", "https://blackwells.co.uk/jacket/500x500/9780375703768.webp"],
    ["The Three-Body Problem (I-III)", "by Cixin L.", "https://www.quickanddirtytips.com/wp-content/uploads/2024/04/Three-body-problem-jpg.webp"],
    ["Castle in the Air", "by D.W.Jones", "https://d9z6htgewkjtb.cloudfront.net/9780006755302.webp"],
    ["Pride and Prejudice", "by J.Austen", "https://i0.wp.com/thestorysanctuary.com/wp-content/uploads/2024/05/Pride-Prejudice-jpg.webp?ssl=1"],
    ["There Is No Antimemetics Division", "by qntm", "https://blackwells.co.uk/jacket/500x500/9780593983751.webp"],
    ["Piranesi", "by S.Clarke", "https://www.deslegte.com/images/cached/resample/webp/data/uploads/375/600/cms_visual_2191770.jpg_1695530545000_375x600_0.8_p-8c5f12ee74.webp"],
    ["Tales from Earthsea", "by U.K.LeGuin", "https://blackwells.co.uk/jacket/500x500/9781481465588.webp"],
    ["Animal Farm", "by G.Orwell", "https://d9z6htgewkjtb.cloudfront.net/9781529978018.webp"], 
    ["1984", "by G.Orwell", "https://marissasbooks.com/cdn/shop/files/marissasbooksandgifts-9780241969694-1984-37914080641223.webp"],  
    ["Crime and Punishment", "by F.Dostoevsky", "https://d9z6htgewkjtb.cloudfront.net/9781631495311.webp"], 
    ["The Count of Monte Cristo", "by A.Dumas and A.Maquet", "https://d9z6htgewkjtb.cloudfront.net/9781667206806.webp"], 
    ["Project Hail Mary", "by A.Weir", "https://www.dragonsteelbooks.com/cdn/shop/articles/SEOon_Project_1.jpg"],
    ["The Martian", "by A.Weir", "https://blackwells.co.uk/jacket/500x500/9780804139021.webp"],
    ["The Hitchhiker's Guide to the Galaxy", "by D.Adams", "https://dauntbooks.co.uk/wp-content/uploads/2021/05/9781529046137.jpg.webp"],
];

const moviesR = [
    ["The Lord of the Rings (I-III)", "(2001,2002,2003)", "https://www.thetexastheatre.com/sites/default/files/styles/poster/public/posters/fellowshipofthering.JPG.webp"],
    ["The Hobbit (I-III)", "(2012-2013-2014)", "https://middleearthtimeline.com/uploads/images/thumbs/800/yHA9Fc37VmpUA5UncTxxo3rTGVA-66eaad7f3a850.webp"],
    ["Nausicaä", "(1984)", "https://cdn.premiumkino.de/movie/2921/2868ee51a6c39bb67b0095c25a984ef6_w900.webp"],
    ["Castle in the Sky", "(1986)", "https://posterhubstudio.com/cdn/shop/files/CASTLE-IN-THE-SKY-MAYUMI-TANAKA-1986-REPRO-MOVIE-POSTER-VINTAGE-HQ_6eab37f3.webp"],
    ["Howl's Moving Castle", "(2004)", "https://icff.ca/wp-content/uploads/2025/03/howls-moving-castle-poster-600x885.webp"],
    ["The Cat Returns", "(2002)", "https://familyfilmcollection.com/media/FFC-0250.film-poster.d78b34b6.poster.360.webp"],
    ["Spirited Away", "(2001)", "https://icff.ca/wp-content/uploads/2026/04/Spirited-Away_poster-600x885.webp"],
    ["Paprika", "(2006)", "https://shop.soggettivagallery.com/wp-content/uploads/Vincent-Aseo-Paprika.webp"],
    ["Treasure Planet", "(2002)", "https://cdn.retrojunk.com/movie-posters/00fe836e-d71c-4271-bcea-0a6de86fd529.webp"],
    ["Atlantis: The Lost Empire", "(2001)", "https://www.onderhond.com/thumbs/img/posters/300xauto/atlantis-lost-empire.webp"],
    ["Murder on the Orient Express", "(2017)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Murder-on-the-Orient-Express-768x1138.webp"],
    // ["Knives Out (I-III)", "(2019,2022,2025)", "https://myhotposters.com/cdn/shop/files/Wake_Up_Dead_Man_A_Knives_Out_Mystery_359_1024x1024.webp"],
    ["Interstellar", "(2014)", "https://cdn.etiketti.app/niagara/poster/interstellar_1781694111403.webp"],
    ["Project Hail Mary", "(2026)", "https://anklerpundits.com/wp-content/uploads/2026/09/project_hail_mary.webp"],
    ["Annihilation", "(2018)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Annihilation-jpg.webp"],
    ["The Endless", "(2017)", "https://media.upflix.pl/renditions/79714/v0/poster_detail@1.webp"],
    ["D&D: Honor Among Thieves", "(2003)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Dungeons-Dragons-Honor-Among-Thieves-jpeg.webp"],
    ["The Thing", "(1982)", "https://img.podpage.com/hlPyWhMoFSfyLjSxLP7SAsneXanVhIeLaHdrh7H1PuI/rs:fit:960:0:1/dpr:1/q:75/aHR0cHM6Ly9tZWRpYS5wb2RwYWdlLmNvbS9wb2RjYXN0cy8xMzMyNTY2MDQ5MjYzNy90aW55bWNlLzBjNGQ5MDk3LWU3ZTctNDIzZi1iMDU2LTMxZGQ4NWEwMWExZi5qcGc.webp"],
    ["District 9", "(2009)", "https://www.onderhond.com/thumbs/img/posters/300xauto/district-9.webp"],
    ["Galaxy Quest", "(1999)", "https://trailersfromhell.com/wp-content/uploads/2024/03/galaxy-quest-poster.jpeg"],
    ["The Hitchhiker's Guide to the Galaxy", "(2005)", "https://www.acmodasi.in/amdb/images/movie/w360/0/74/the-hitchhikers-guide-to-the-galaxy-2005-96759.webp"],
    ["A.I. Artificial Intelligence", "(2001)", "https://cinephilecorner.com/wp-content/uploads/2026/06/ai-artificial-intelligence-movie-poster-200x300.webp"],
    ["Time Trap", "(2017)", "https://media.upflix.pl/renditions/239213/v1/poster_detail@1.webp"],
    ["Joker", "(2019)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Joker-768x1152.webp"],
    ["Pride and Prejudice", "(2005)", "https://d39yyq6mebmxrn.cloudfront.net/legacy/tt0414387.webp"],
    // ["Jurassic Park III", "(2001)"],
    // ["Ghostbusters", "(1984)", "https://thetexastheatre.com/sites/default/files/styles/poster/public/posters/7E8nLijS9AwwUEPu2oFYOVKhdFA.jpg.webp"],
    ["Spiderman:Into the Spiderverse", "(2018)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Spider-Man-Into-the-Spider-Verse-jpg.webp"],
];
const moviesQ = [
    ["The Mist", "(2007)", "https://www.acmodasi.in/amdb/images/movie/w360/0/58/the-mist-2007-67503.webp"],
    ["Pontypool", "(2008)", "https://www.acmodasi.in/amdb/images/movie/w360/2/39/pontypool-2009-1046882.webp"],
    ["The Boy and the Heron", "(2023)", "https://assets.eyefilm.nl/images/posters/_640x916_crop_center-center_none/1159210/poster-The-Boy-and-the-Heron-Hayao-Miyazaki-JP-2023.webp"],
    ["Triangle", "(2009)", "https://www.acmodasi.in/amdb/images/movie/w360/2/64/triangle-2009-35816.webp"],
    ["The Disappearance  of Haruhi Suzumiya", "(2010)", "https://cdn.printblur.com/unsafe/960x960/assets.printblur.com/2025/11/29/692a6192b8fd30.01858213.webp"],
    ["Invasion of the Body Snatchers", "(1956)", "https://www.acmodasi.in/amdb/images/movie/w360/1/15/invasion-of-the-body-snatchers-1956-213565.webp"],
    ["2001: A Space Odyssey", "(1968)", "https://www.acmodasi.in/amdb/images/movie/w360/0/0/2001-a-space-odyssey-1968-178657.webp"],
    ["Joker2", "(2024)", "https://www.acmodasi.in/amdb/images/movie/w360/88/97/joker-folie-a-deux-2024-585996.webp"],
];

const musicalR = [
    ["The Phantom of the Opera", "by A.L.Webber"],
    ["Epic: The Musical", "by J.Rivera-Herrans"],
    ["Hamilton", "by L.M.Miranda"],
    ["Hadestown", "by A.Mitchell"],
    ["The Hunchback of Notre Dame", "by A.Menken and S.Schwartz"],
    ["Anastasia", "by S.Flaherty and L.Ahrens"],
    ["Jekyll & Hyde", "by L.Bricusse, F.Wildhorn and S.Cuden"],
    ["Death Becomes Her", "J.Mattison and N.Carey"],
    ["The Guy Who Didn't Like Musicals", "by StarKid Productions"],
    ["Twisted", "by StarKid Productions"],
    ["36 Questions", "by C.Littler and E.Winter"],
    ["Les Misérables", "by CM.Schönberg and H.Kretzmer"],
    ["Into the Woods", "by S.Sondheim"],
    ["Six", "by M.Z.Danielewski"],
    ["Chicago", "by J.Kander and F.Ebb"],
];
const musicalQ = [
    ["The Book of Mormon", "by T.Parker, M.Stone and R.Lopez"],
    ["& Juliet", "by M.Martin"],
];

const comicsR = [
    ["Red River", "by Shinohara C."],
    ["Fom Far Away", "by Hikawa K."],
    ["7 Seeds", "by Tamura Y."],
    ["One Husband is Enough", "by SY.Go"],
    ["Trapped/Olgami", "by Haemuri"],
    ["The Golden Forest", "by Gyeon-Ji, SR.Yun"],
    ["Greatest State Developer", "by BG.Mun, HM.Lee "],
    ["Painter Who Draws Dungeons", "by O-Sot and Chwimigeuljuui"],
    ["44th Survival Period Class", "by SangC"],
    ["Surviving Romance", "by Y.Lee"],
    ["The Knight and her Emperor", "by Anyeongwonsungi, Gyeoul and He-Yum"],
    ["Delicious in Dungeon", "by Kui R."],
    ["Demon Slayer", "by Gotouge K."],
    ["The Water Dragon's Bride", "by Touma R."],
    ["Basara", "by Tamura Y."],
    ["Tokyo Crazy Paradise", "by Nakamura Y."],
    ["Primitive Boyfriend", "by Kitafuku Y."],
    ["Why Raeliana Ended Up at the Duke's Mansion", "by Go-Rae"],
    ["Cheese in the Trap", "by Sunkki"],
    ["Concubine Walkthrough", "by BongBong"],
    ["Jack: The American Ghost", "by JH.Han"],
    ["Empress of Another World", "by YY.Lee and SR.Im"],
    ["For Better or For Worse", "by HD.No"],
    ["I Choose the Emperor Ending", "by SO.Kim"],
    ["Within the Villainess", "by Makiburo and Shiraume N."],
    ["As you Wish Prince", "by Mokgamgi"],
    ["Another Typical Fantasy Romance", "by Wolhet"],
    ["Winter Woods", "by Cosmos"],
    ["Kneel Before Me", "by Sosu"],
    ["1/2 Prince", "by Yu W."],
    ["Glass Mask", "by Miuchi S."],
    ["Uzumaki", "by Ito J."],
    ["Yakuza Fiancé", "by Konishi A."],
];
const comicsQ = [
    ["Emperor Hunt", "by Supirang"],
    ["Lord of Mysteries", "by Cuttlefish That Loves Diving"],
    ["Omniscient Reader", "by Singsyong and UMI"],
    ["Absolute Regression", "by JP and YH.Jang"],
    ["Hand Jumper", "by SLEEPACROSS"],
    ["Undead Unlock", "by Tozuka Y."],
    ["Your Throne", "by Sam"],
    ["Firefly Wedding", "by Tachibana O."],
    ["The king's Beast", "by Touma R."],
    ["Fog Land", "by POGO"],
    ["Shotgun Boy, Sweet Home", "by C.Kim"],
    ["Pyramid Game", "by Dalgonyak"],
    ["Guardians of the Lamb", "by Juns"],
];

const gameR = [ 
    ["Fire Emblem: Three Houses", "by Intelligent Systems and Koei Tecmo"], 
    ["Zelda: Breath of the Wild", "by Nintendo"],  
    ["Zelda: Ocarina of Time", "by Nintendo"], 
    ["ENA: Dream BBQ", "by ENA team"],  
    ["Slay the Princess", "by Black Tabby Games"], 
    ["Horizon: Zero Dawn", "by Guerilla Games"], 
    ["Story of Seasons: grand Bazaar", "by Marvelous Inc"], 
    ["Spore", "by Maxis, EA"],   
    ["Shinkansen 0", "by Chilla's Art"],   
];
const gameQ = [
    ["Assasin's Creed: Odyssey", "by Ubisoft"], 
    ["Octopath Traveler I,II,0", "by Square Enix"], 
    ["Outer Wilds", "by Mobious Digital"], 
    ["Final Fantasy VI,IX", "by Square Enix"], 
    ["Dragon Quest III", "by Square Enix"], 
    ["South of Midnight", "by Compulsion Games"], 
    ["Stacklands", "by Sokpop Collectives"], 
];

const showR = [
    ["Avatar the Last Airbender", "(2005-2008)"],
    ["MobPsycho 100", "(2016-2022)"],
    ["Doctor Who (S1-S9)", "(2005-2015)"],
    ["Sherlock", "(2010-2017)"],
    ["Amphibia", "(2019-2022)"],
    ["The Promised Neverland (S1)", "(2020)"],
    ["Gachiakuta", "(2025)"],
    ["The Legend of Korra", "(2012-2014)"],
    ["Zenshu", "(2025)"],
    ["Blood C", "(2011)"],
    ["Toilet-Bound Hanako-kun", "(2020-2025)"],
    ["Demon Slayer:Kimetsu no Yaiba", "(2019-2024)"],
    ["The Twilight Zone", "(1959-1964)"],
    ["Star vs the Forces of Evil", "(2015-2019)"],
    ["Over the Garden Wall", "(2014)"],
    ["Amnesia", "(2013)"],
    ["Akudama Drive", "(2020)"],
    ["Fruit Basket", "(2019-2021)"],
    ["Mermaid Melody: Pitchi Pitchi Pitch", "(2003-2004)"],
    ["Tokyo Mew Mew", "(2002-2003)"],
    ["Shugo Chara!", "(2007-2008)"],
    ["Pretear", "(2001)"],
    ["UFO Baby", "(1998-2002)"],
];
const showQ = [
    ["Blood +", "(2005-2006)"],
    ["Fullmetal Alchemist: Brotherhood", "(2009-2010)"],
    ["Better Call Saul", "(2015-2022)"],
    ["Severance", "(2022)"],
    ["Bye Bye, Earth", "(2024-2025)"],
    ["Trigun Stampede", "(2023)"],
    ["The Melancholy of Haruhi Suzumiya", "(2006-2009)"],
    ["Jaadugar", "(2026)"],
    ["Code Geass: Lelouch of the Rebellion", "(2006-2008)"],
    ["Link Click", "(2021)"],
    ["Puella Magi Madoka Magica", "(2011)"],
    ["Cowboy Bebop", "(1998-1999)"],
];



function backToAll(){ 
    document.getElementById("mediaOptionChoice").style.backgroundImage = "url(https://media2.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cm9rZG0zM2w1MnUzc3I0dnlubDM2eGQxaDN2aGc5OG5sa2RmNWV3bSZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/e5Sm1mk2alacB3DuFZ/giphy.webp)"; 
    document.getElementById("mediaChoices").style.display = "grid"; 
    document.getElementById("mediaOptionsContent").style.display = "none";  
    document.getElementById("backBtnMedia").style.display = "none"; 
    document.getElementById("topPage").style.display = "none"; 
    document.getElementById("mediaContent").style.display = "none"; 

    document.getElementById("contentMatter").style.marginBottom = "0";

    document.getElementById("backBtnMedia").onclick = () => { backToAll(); };
    document.getElementById("mediaOptionChoice").onclick = () => { backToAll(); };
}

backToAll();
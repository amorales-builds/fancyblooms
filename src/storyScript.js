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
    //text, titles
    document.getElementById("storyBody").style.fontFamily = "Metamorphous";    
    document.getElementById("contentTopic").style.display = "none";
    document.getElementById("storyTitle").style.display = "block";
    document.getElementById("storyDate").style.display = "block";
    document.getElementById("mediaReviews").style.display = "none";
    document.getElementById("mediaOptions").style.display = "none";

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

    document.querySelector(':root').style.setProperty('--colorAccent', '#a8c23f');  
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
        top: 50,
        left: 60,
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
    
    document.getElementById("mediaChoices").style.display = "none";  
    document.getElementById("mediaOptionsContent").style.display = "grid";  
    document.getElementById("backBtnMedia").style.display = "block";  

    const mediaOption = document.getElementById("mediaOptionChoice");
    inQueue.innerHTML = "";
    reviewLinks.innerHTML = "";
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
    });
    mediaR.forEach((file, i) => {
        const list = document.createElement("ul");

        list.innerText = `> ${file[0]}`;

        document.getElementById("reviewLinks").appendChild(list);
    });
}

const bookR = [
    ["Howl's Moving Castle", "by D.W.Jones"],
];
const bookQ = [
    ["House of Leaves", "by M.Z.Danielewski"],
    ["Pride and Prejudice", "by J.Austen"],
    ["There Is No Antimemetics Division", "by qntm"],
    ["Piranesi", "by S.Clarke"],
    ["Tales from Earthsea", "by U.K.LeGuin"],
    ["Animal Farm", "by G.Orwell"], 
    ["1984", "by G.Orwell"],  
    ["Crime and Punishment", "by F.Dostoevsky"], 
    ["The Count of Monte Cristo", "by A.Dumas and A.Maquet"], 
    ["House of Leaves", "by M.Z.Danielewski"],
    ["Pride and Prejudice", "by J.Austen"],
    ["There Is No Antimemetics Division", "by qntm"],
    ["Piranesi", "by S.Clarke"],
    ["Animal Farm", "by G.Orwell"], 
    ["1984", "by G.Orwell"],  
    ["Crime and Punishment", "by F.Dostoevsky"], 
    ["The Count of Monte Cristo", "by A.Dumas and A.Maquet"], 
];

const moviesR = [
    ["House of Leaves", "by M.Z.Danielewski"],
];
const moviesQ = [
    ["Pride and Prejudice", "by J.Austen"],
];

const musicalR = [
    ["There Is No Antimemetics Division", "by qntm"],
];
const musicalQ = [
    ["House of Leaves", "by M.Z.Danielewski"],
];

const comicsR = [
    ["Piranesi", "by S.Clarke"],
];
const comicsQ = [
    ["There Is No Antimemetics Division", "by qntm"],
    ["Piranesi", "by S.Clarke"],
];

const gameR = [
    ["1984", "by G.Orwell"],  
];
const gameQ = [
    ["Animal Farm", "by G.Orwell"], 
    ["1984", "by G.Orwell"],  
];

const showR = [
    ["House of Leaves", "by M.Z.Danielewski"],
];
const showQ = [
    ["Crime and Punishment", "by F.Dostoevsky"], 
    ["The Count of Monte Cristo", "by A.Dumas and A.Maquet"], 
    ["House of Leaves", "by M.Z.Danielewski"],
];

document.getElementById("backBtnMedia").addEventListener('click', async () => {     
    document.getElementById("mediaOptionChoice").style.backgroundImage = "url(https://media2.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cm9rZG0zM2w1MnUzc3I0dnlubDM2eGQxaDN2aGc5OG5sa2RmNWV3bSZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/e5Sm1mk2alacB3DuFZ/giphy.webp)"; 
    document.getElementById("mediaChoices").style.display = "grid"; 
    document.getElementById("mediaOptionsContent").style.display = "none";  
    document.getElementById("backBtnMedia").style.display = "none";  
})

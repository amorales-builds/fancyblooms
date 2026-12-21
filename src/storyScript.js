// lists
const lists = [
    
    ["horror rom", "Trapped/Olgami", "Romance, Psychological, Horror", "https://cdn.anisearch.es/images/manga/cover/62/62350_600.webp", "Enemies to lovers. These two HATE each other at first, straight up murderous. Happy ending tho!"],
    ["horror rom", "Villains are Destined to Die", "Romance, Psychological, Horror", "https://img.sos-dan.net/720/01K/G/B/2WZ4J9GZ3W56B87MNHWD3.webp", "Green flag romance (trust), red flag EVERYTHING else. The horrifying part is how the world treats our female lead."],
    ["horror rom", "One Husband is Enough", "Romance, Psychological, Horror", "https://s.mfcdn.nl/images/poster/2/60/2607a242ca694e9dad0696e86b9bb7c7.webp", "Do not make the mistake of thinking this is a harem, this woman is living a horror story. Imagine wishing to be loved by everyone, and having it come true in the worst way possible."],
    ["horror rom", "Trapped With the Male Lead in a Horror Game", "Romance, Fantasy, Horror", "https://media.valirscans.org/series/2026/02/cover-8bcdc446fd4e91ddc5fe75fb0e34224b.webp", "Wake up trapped in a haunted mansion with no control over your evil actions, then enters the hero who could break the curse, but he's in danger of turning insane."],
    ["horror rom", "How to Survive as a Maid in a Horror Game", "Romance, Psychological, Horror", "https://cdn.mangaupdates.com/image/i545217.jpg", "Not a fan of who the male lead is said to be, but a big fan of everything else. The horror in this one is so well done, and the romance is so intense."],
    ["horror rom", "The Rules of Rose Ivy Manor", "Romance, Horror, Comedy", "https://cdn.thestorygraph.com/r4ugd4rdnx2lttv7ixnvj2514cvk", "If there's something I love more than romance horror, it's romance horror comedy. This female lead is so convinced she's in a romance novel that the lovecraftian horror just doesn't work on her. Hilarious."],
    ["horror rom", "Dreaming Freedom", "Romance, Psychological, Suspense", "https://www.manga-news.com/public/images/series/Dreaming_Freedom_-_Webtoon.webp", "Horrific reality, nightmares, and unhealthy attatchments."],
    ["horror rom", "Toilet-Bound Hanako-kun", "Romance, Fantasy, Comedy", "https://www.acmodasi.in/amdb/images/tv/w360/9/52/toilet-bound-hanako-kun-2020-1358440.webp", "Mild-horror. Our protagonist just keeps being tormented by creatures beyond her comprehension, one of them being her love interest."],
    ["horror rom", "Cheese in the Trap", "Romance, Psychological, Suspense", "https://www.manga-news.com/public/images/series/Cheese_in_the_trap_1_kbooks.webp", "Prepare for your anxiety levels to rise. The male lead on this one is so difficult to figure out at first, and there's a certain horror to his obsession."],

    ["unconventional ml", "How to Become a Lord in Another World with a Smartphone", "Romance, Fantasy, Josei", "https://files.kenmei.co/uploads/manga_series/132891/cover/webp-thumbnail-large-0b632cd7005f512144513e8d599d2c3c.webp", "Male lead looks like the stereotype classic villain, with mustache, beard, and a scowl. The way his heart softens and burns for our protagonists is very sweet."],  
    ["unconventional ml", "The Savior's Book Café Story in Another World", "Romance, Fantasy, Josei", "https://img.sos-dan.net/720/01K/G/A/DE75SPT49RH5FVB2ZQ8FX.webp", "Male lead has eye wrinkles and is a mature knight. The couple's love is very peaceful and sweet."],   
    ["unconventional ml", "Another Typical Fantasy Romance", "Romance, Fantasy, Josei", "https://media.valirscans.org/series/2026/03/cover-16d4a59fe93b57d0f21fbab35620d280.webp", "Anything but typical. The male lead stays gruff and rough on the outside, but it's an absolute sweetheart. His relationship with the female lead is the textbook definiton of healthy couple dynamics."],  
    ["unconventional ml", "Bring the Love", "Romance, Fantasy, Josei", "https://img.sos-dan.net/600/01M/3/8/1R7AYZ0JCDWA2ZE2M4118.jpg", "Scarred and traumatized by the war, this male lead proposes to our protagonist with no hope for his love to be reciprocated, and yet love blossoms."],  
    ["unconventional ml", "The Villainess Wants to Marry a Commoner!!", "Romance, Fantasy, Comedy", "https://i.namu.wiki/i/LpdYyjThEmLJBpwYOlkJMKuZnbM657mVMRjr8ISm9l0w5FOrJ4CtB5v1uayW_aYtMaTAwU2Xb9PBor0yM3bwrg.webp", "Why aren't there more foxed-eyed male leads like this one? It's such an attractive trait in my opinion!"],    
    // ["unconventional ml", "Devils' Line", "Romance, Adult, Mature", "https://img.sos-dan.net/720/01K/G/9/8HSE6BT1C80NGVEKSJ0YQ.webp", "Male lead looks so sleep-deprived and anemic (he is), but I think he's supposed to be handsome in cannon."], 
    ["unconventional ml", "The Lady Likes a Nerd Over Princes", "Romance, Fantasy, Comedy", "https://s.mfcdn.nl/images/poster/f/44/f44e19c5e2ab51960136fd3dcd1f8a1d.webp", "Male lead is a very gloomy little guy, and female lead loves everything about him, while shunning the arrogant prince."],     
    ["unconventional ml", "Down the Flowery Path of Villainy", "Romance, Fantasy, Comedy", "https://images.komiwa.net/komiwa-images/covers/df51ae380d24b61f.webp", "What if evil, bald, and stocky was the reincarnated villainess' type? A question answered in this manga."],      
    ["unconventional ml", "Love of Kill", "Action, Mystery, Romance", "https://img.sos-dan.net/1200/01K/G/9/E3X8W3PREDSPCMKJ3Y53K.webp", "Fox-eyed assasin male lead who always sports a smile when he's with our very stoic female lead."],      


    ["childcare", "On the Way to Meet Mom", "Sci-fi, Fantasy, Adventure", "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/onmywattomeetmom.jpg", "Haven't been able to finish it because I couldn't stop crying on each chapter. It's heartbreaking, although I skipped to the end and it seems like a happy ending."],
    ["childcare", "Dungeons and Crayons", "Sci-fi, Fantasy, Comedy", "https://www.chapterbrief.net/images/series/dungeons-and-crayons.webp", "She's soooo cute. I love stories where everybody's captivated by the baby's cuteness! Found family ftw!"],
    ["childcare", "Stardust Family", "Sci-fi, Psychological, Bittersweet", "https://www.manga-news.com/public/images/series/Stardust_Family_-_Tome_1_-_Vega.webp", "Beautiful short story about found family, childcare, and waiting for the right people to enter your life. Prepare the tear factory for this one."],
    ["childcare", "Mom's Contract Marriage", "Fantasy, Romance, Comedy", "https://i.namu.wiki/i/DpxMcmm8vBnZWgPwg8JNkVB67fVeJJ1N7UmMIN3qbxchE-8pbYM7goAkvy5k9ALEdiyQEk5_F8HRfQia8AGfxQ.webp", "I've yet to finish this one, but I've heard good things, and it looks very cute!"],

    ["tribal", "Sousei no Taiga", "Action, Adventure, Survival", "https://www.manga-news.com/public/images/series/sosei-no-taiga-1-jp.webp", "College students travel back into neolithic times, join a tribe of homosapiens, and eventually fight Nazis. Pretty rad."],  
    ["tribal", "A Bride's Stories/Otoyomegatari", "Historical, Fiction, Romance", "https://www.manga-news.com/public/images/series/Bride-Stories.webp", "A variety of wonderful stories about the lives of women from different nomadic tribes on the nineteenth-century Silk Road."], 
    ["tribal", "Primitive Boyfriend", "Romance, Fantasy, Adventure", "https://img.sos-dan.net/1200/01K/G/9/BSK77GB3R5NW06ZQ6VWMM.webp", "Goes through different time periods."],     
    ["tribal", "7 Seeds", "Sci-fi, Adventure, Survival", "https://www.manga-news.com/public/images/series/.7seeds-1-pika_large.webp", "Tribes, but after the apocalypse."],
    ["tribal", "Basara", "Adventure, Romance, Fantasy", "https://img.sos-dan.net/720/01K/G/B/BKTH55ZE091E9YJGAHVDW.webp", "Tribal woman takes the lead role in a world-changing prophecy."], 
    ["tribal", "Eden no Ori", "Action, Adventure, Survival", "https://production.image.azuki.co/a96a47a6-c815-4af2-81ee-82d2d67731ff/800.webp", "If you can overlook uncomfortably sexualized angles, I think the story is very much worth it."], 

    ["unique", "Delicious in Dungeon", "Fantasy, Adventure, Psychological", "https://aniimeshop.com/cdn/shop/files/MANG3124_1024x1024.webp", "Let's eat fantasy creatures to survive, and explain videogame dungeon mechanics with speculative biology!"],
    
    ["hate love", "Pride and Prejudice", "Romance, Drama, Fiction", "https://d39yyq6mebmxrn.cloudfront.net/legacy/tt0414387.webp", "Classic in the hate-to-love trope. Horrible first impressions, will love still bloom?"],
    ["hate love", "Why Raeliana Ended Up at the Duke's Mansion", "Romance, Fantasy, Drama", "https://waltscomicshop.com/cdn/shop/files/why-raeliana-ended-up-at-the-dukes-mansion-gn-vol-08-3691649_grande.webp", "Intellectual equals that do not trust each other develop a surprisingly organic and intense love."],
    ["hate love", "I Found a Husband When I Picked Up the Male Lead", "Romance, Fantasy, Comedy", "https://i.namu.wiki/i/jTWgBPz3bU1uhe-k-qbNyaG08KjXVtNqUHDwn_be4rKXzvoRbyN2Q0jSoMCxTAxJQKK74EprfllJypDEV4Vm2Q.webp", "Female lead wakes up in the body of a greedy noble woman, and must confront the fervent accusations of our very untrusting male lead to save her family from debt."],
    ["hate love", "For Better or For Worse", "Romance, Comedy, Fantasy", "https://covers.mangatime.net/9e1e6c69-4d22-463c-aebf-a80fbfde53ba/de6158cc0464ee9ddc74cab2e7a6b3d79aabba9a_360.webp", "She hates him, he thinks she's a bother, let's arrange a marriage!"],
    ["hate love", "Revenge Wedding", "Romance, Fantasy, Comedy", "https://d1ed0vta5mrb00.cloudfront.net/comics/204/thumbnails/134x194_3611e79a-c03f-4205-9cb5-12f4ae1e8d8e.jpg", "Take the two most hated people, marry them without their knowledge, and throw them on a deserted island for their honeymoon. What could go wrong?"],
]


//collabWorks
const files = [
    ["hotel", "Management", "/docs/collabs/jgh_aa0003_grandReopening.txt"], //2026.dec.18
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
                    case 2: 
                        y = "hotel";  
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
                    case 2: 
                        y = "Management";  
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
const shorts = [
    ["/docs/stories/nothingYet.txt", "Nothing Yet","xx/xx/xx"],
    // ["/docs/stories/shorts/giraffe.txt", "Giraffe","12/07/22"],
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
navStories(2,1);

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

    document.getElementById("contentMatter").style.backgroundColor = "var(--colorLighterTransparentish)";
    // document.getElementById("contentMatter").style.backgroundColor = "transparent";
    // document.getElementById("contentMatter").style.background = "linear-gradient(180deg,rgba(109, 168, 143, 0.8) 55%, rgba(232, 193, 210, 0.9) 100%)"
    
    document.getElementById("optionContent").style.height = "84vh";
    document.getElementById("compartment").style.height = "83.2vh";
    
    document.getElementById("contentMatter").style.marginRight = "6.85vw";
    document.getElementById("contentMatter").style.marginLeft = "6.85vw";

    document.getElementById("optionContent").style.position = "fixed";
    document.getElementById("optionContent").style.right = "1.5vh";

    document.getElementById("compartment").style.position = "fixed";
    document.getElementById("compartment").style.left = "1.5vh";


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


const bookR = [
    ["The Hobbit", "by J.R.R.Tolkien", "https://dauntbooks.co.uk/wp-content/uploads/2021/09/9780261103344.jpg.webp", "9/10", "Completed — Book", "Fantasy, Adventure, Family", "Highly enjoyable! \n\nI read this book while on my senior year as a Computer Science major, so I read on and off between busy weeks. I had already watched the movies and new very well that it was not the same, but the differences still surprised me. This book is such a jolly treat, you can tell the author made it for the enjoyment of his children, it has songs, and humor, and although the characters go through difficult times, there's always a sense of hope and adventure as our main character, Bilbo, grows and transforms. Bilbo goes back to the same home he left, but he is not the same Hobbit that left. \n\nI recommend it as a light-ish read."],
    ["The Chronicles of Narnia (I-VII)", "by C.S.Lewis", "https://koorong.com/cdn/shop/files/9780008752828_0.webp", "9/10", "Completed — Books (I, III, IV, V)", "Fantasy, Adventure, Family", " I'm in the process of rereading these, since my beautiful cousin bought me the whole heptalogy in one volume.It's a gorgeous tome! I'm only sad it's not very portable.\n\nThe Chronicles of Narnia is such classic children's adventure lit. Of course, it's very well known that the whole series is a Christian allegory and follows common themes with the Bible. I'm a Christian so this is not only a plus, but also the reason why I think so highly of the series. C.S. Lewis is one of my favorite theologians, even if you think Narnia is corny, I asure you you'll have your heartstrings pulled reading his other writings on love and grief\n\nAll in  all, wonderful, and very british (lol)."],
    ["Howl's Moving Castle", "by D.W.Jones", "https://d9z6htgewkjtb.cloudfront.net/9780061478789.webp", "9/10", "Completed — Audiobook", "Fantasy, Adventure, Romance, Family", "I've been stalking my local bookshops for this book, ever since I finished listening to the full audiobook, will probably have to buy it on amazon.\n\nHowl's Moving Castle is a wonderful tale of magic, comedy, and romance. Our protagonist, Sophie, is so delightfuly bossy and no-nonsense, she really takes full advantage of the curse placed upon her to be a cranky old lady, and I say this as a compliment. Also Howl, our love interest and who the book is named after, is such a mess! And I say that with all the love in my heart, since he does grow as the story progresses. I really couldn't feel their romantic chemistry at some points, but it was very clear how much they cared for each other and how much fun they had together, and isn't that what love is truly about?"],
    ["The Wormling (I-V)", "by J.B.Jenkins and C.Fabry", "https://www.eden.co.uk/images/500/9781414301570.webp", "10/10", "Completed — Series", "Fantasy, Adventure, Children", ""],
    ["Tulia y la tecla mágica", "by M.Baranda", "https://www.libreriavirgo.com.mx/imagenes/9789702/978970200989.webp", "9/10", "Completed — Book", "Fantasy, Adventure, Children", ""],
    ["Confidencias de un superhéroe", "by J.Alfonso Sandoval", "https://m.media-amazon.com/images/I/51907FD9J8L._AC_UF1000,1000_QL80_.jpg", "7/10", "Completed — Book", "Fantasy, Adventure, Children", ""],
];
const bookQ = [
    ["The Lord of the Rings (I-III)", "by J.R.R.Tolkien", "https://mabooko.com/wp-content/uploads/2025/03/The-Fellowship-of-the-Ring-book-2-1-600x960-600x900-1.webp"],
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
    ["The Lord of the Rings (I-III)", "(2001,2002,2003)", "https://www.thetexastheatre.com/sites/default/files/styles/poster/public/posters/fellowshipofthering.JPG.webp", "10/10", "Completed — Physical Media", "Fantasy, Adventure, Family", "Extended editions ftw!"],
    ["The Hobbit (I-III)", "(2012-2013-2014)", "https://middleearthtimeline.com/uploads/images/thumbs/800/yHA9Fc37VmpUA5UncTxxo3rTGVA-66eaad7f3a850.webp", "10/10", "Completed — Physical Media", "Fantasy, Adventure, Family", ""],
    ["Nausicaä", "(1984)", "https://cdn.premiumkino.de/movie/2921/2868ee51a6c39bb67b0095c25a984ef6_w900.webp", "10/10", "Completed — Physical Media", "Fantasy, Family, Adventure", ""],
    ["Castle in the Sky", "(1986)", "https://posterhubstudio.com/cdn/shop/files/CASTLE-IN-THE-SKY-MAYUMI-TANAKA-1986-REPRO-MOVIE-POSTER-VINTAGE-HQ_6eab37f3.webp", "10/10", "Completed — Physical Media", "Fantasy, Family, Adventure, Romance", ""],
    ["Howl's Moving Castle", "(2004)", "https://icff.ca/wp-content/uploads/2025/03/howls-moving-castle-poster-600x885.webp", "9/10", "Completed — Physical Media", "Fantasy, Family, Adventure, Romance", "This is such a romantic movie! <3\n\n I want the first dance in my wedding to the tune of \"The Merry-Go-Round of Life\" from the score. It's truly wonderful to have a movie about a vain man falling in love with a woman for her heart. Every single character changes for the better, it's an awesome story.\n\nSpoiler Alert:\nI just love how in so many Ghibli movies, yesterday's enemy is today's friend, the Witch of the Waste being this terrifying woman in the beginning and ending up as a sweet granny is one of my favorite parts of this movie."],
    ["The Cat Returns", "(2002)", "https://familyfilmcollection.com/media/FFC-0250.film-poster.d78b34b6.poster.360.webp", "9/10", "Completed — Physical Media", "Fantasy, Family, Adventure", ""],
    ["Spirited Away", "(2001)", "https://icff.ca/wp-content/uploads/2026/04/Spirited-Away_poster-600x885.webp", "7/10", "Completed — Physical Media", "Fantasy, Family, Adventure", ""],
    ["Paprika", "(2006)", "https://shop.soggettivagallery.com/wp-content/uploads/Vincent-Aseo-Paprika.webp", "8/10", "Completed — Online", "Fantasy, Psychological, Mystery", ""],
    ["Treasure Planet", "(2002)", "https://cdn.retrojunk.com/movie-posters/00fe836e-d71c-4271-bcea-0a6de86fd529.webp", "10/10", "Completed — Physical Media", "Science-fantasy, Family, Adventure", ""],
    ["Atlantis: The Lost Empire", "(2001)", "https://www.onderhond.com/thumbs/img/posters/300xauto/atlantis-lost-empire.webp", "10/10", "Completed — Online", "Science-fantasy, Family, Adventure, Romance", ""],
    ["Murder on the Orient Express", "(2017)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Murder-on-the-Orient-Express-768x1138.webp", "9/10", "Completed — Cinema", "Mystery, Detective", ""],
    ["Interstellar", "(2014)", "https://cdn.etiketti.app/niagara/poster/interstellar_1781694111403.webp", "9/10", "Completed — Physical Media", "Sci-fi, Space, Apocalyptic", ""],
    ["Project Hail Mary", "(2026)", "https://anklerpundits.com/wp-content/uploads/2026/09/project_hail_mary.webp", "10/10", "Completed — Online", "Sci-fi, Space, Apocalyptic", ""],
    ["Annihilation", "(2018)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Annihilation-jpg.webp", "8/10", "Completed — Online", "Sci-fi, Psychological, Apocalyptic", ""],
    ["The Endless", "(2017)", "https://media.upflix.pl/renditions/79714/v0/poster_detail@1.webp", "9/10", "Completed — Online", "Sci-fi, Psychological, Apocalyptic", ""],
    ["Pontypool", "(2008)", "https://www.acmodasi.in/amdb/images/movie/w360/2/39/pontypool-2009-1046882.webp", "7/10", "Completed — Online", "Sci-fi, Apocalyptic, Zombies", ""],
    ["D&D: Honor Among Thieves", "(2023)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Dungeons-Dragons-Honor-Among-Thieves-jpeg.webp", "9/10", "Completed — Physical Media", "Fantasy, Adventure, Comedy", ""],
    ["The Thing", "(1982)", "https://img.podpage.com/hlPyWhMoFSfyLjSxLP7SAsneXanVhIeLaHdrh7H1PuI/rs:fit:960:0:1/dpr:1/q:75/aHR0cHM6Ly9tZWRpYS5wb2RwYWdlLmNvbS9wb2RjYXN0cy8xMzMyNTY2MDQ5MjYzNy90aW55bWNlLzBjNGQ5MDk3LWU3ZTctNDIzZi1iMDU2LTMxZGQ4NWEwMWExZi5qcGc.webp", "9/10", "Completed — Online", "Sci-fi, Psychological, Mystery, Thriller", ""],
    ["District 9", "(2009)", "https://www.onderhond.com/thumbs/img/posters/300xauto/district-9.webp", "8/10", "Completed — Online", "Sci-fi", ""],
    ["Galaxy Quest", "(1999)", "https://trailersfromhell.com/wp-content/uploads/2024/03/galaxy-quest-poster.jpeg", "8/10", "Completed — Online", "Sci-fi, Comedy", ""],
    ["The Hitchhiker's Guide to the Galaxy", "(2005)", "https://www.acmodasi.in/amdb/images/movie/w360/0/74/the-hitchhikers-guide-to-the-galaxy-2005-96759.webp", "8/10", "Completed — Online", "Sci-fi, Comedy", ""],
    ["A.I. Artificial Intelligence", "(2001)", "https://cinephilecorner.com/wp-content/uploads/2026/06/ai-artificial-intelligence-movie-poster-200x300.webp", "8/10", "Completed — Online", "Sci-fi, Apocalyptic", "Tear jerker.\n\n"],
    ["Time Trap", "(2017)", "https://media.upflix.pl/renditions/239213/v1/poster_detail@1.webp", "9/10", "Completed — Online", "Sci-fi, Thriller, Suspense", ""],
    ["Joker", "(2019)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Joker-768x1152.webp", "10/10", "Completed — Online", "Mature, Psychological, Tragedy", ""],
    ["Spiderman:Into the Spiderverse", "(2018)", "https://www.rogerebert.com/wp-content/uploads/2024/08/Spider-Man-Into-the-Spider-Verse-jpg.webp", "9/10", "Completed — Online", "Superhero, Action", ""],
    ["Barbie: Princess and the Pauper", "(2004)", "https://images.igdb.com/igdb/image/upload/t_original/co6t4p.webp", "9/10", "Completed — Physical Media", "Family, Romance, Adventure", ""],
    ["Barbie: 12 Dancing Princesses", "(2006)", "https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/barbie_12_princesses.webp", "9/10", "Completed — Physical Media", "Family, Romance, Adventure", ""],
    ["Pride and Prejudice", "(2005)", "https://d39yyq6mebmxrn.cloudfront.net/legacy/tt0414387.webp", "9/10", "Completed — Online", "Romance, Drama", ""],
];
const moviesQ = [
    ["The Boy and the Heron", "(2023)", "https://assets.eyefilm.nl/images/posters/_640x916_crop_center-center_none/1159210/poster-The-Boy-and-the-Heron-Hayao-Miyazaki-JP-2023.webp"],
    ["Triangle", "(2009)", "https://www.acmodasi.in/amdb/images/movie/w360/2/64/triangle-2009-35816.webp"],
    ["The Disappearance  of Haruhi Suzumiya", "(2010)", "https://cdn.printblur.com/unsafe/960x960/assets.printblur.com/2025/11/29/692a6192b8fd30.01858213.webp"],
    ["Invasion of the Body Snatchers", "(1956)", "https://www.acmodasi.in/amdb/images/movie/w360/1/15/invasion-of-the-body-snatchers-1956-213565.webp"],
    ["2001: A Space Odyssey", "(1968)", "https://www.acmodasi.in/amdb/images/movie/w360/0/0/2001-a-space-odyssey-1968-178657.webp"],
    ["Joker2", "(2024)", "https://www.acmodasi.in/amdb/images/movie/w360/88/97/joker-folie-a-deux-2024-585996.webp"],
];

const musicalR = [
    ["The Phantom of the Opera", "by A.L.Webber", "https://www.broadwaysd.com/wp-content/uploads/2026/03/PHANTOM-main.webp", "10/10", "Completed — Online Album", "Romance, Drama", ""],
    ["Epic: The Musical", "by J.Rivera-Herrans", "https://smartbitchestrashybooks.com/WP/wp-content/uploads/2025/02/Epic_The_Musical_Album_Cover-300x300.webp", "9/10", "Completed — Online Album", "Action, Adventure, Romance", ""],
    ["Hamilton", "by L.M.Miranda", "https://www.acmodasi.in/amdb/images/movie/w360/55/65/hamilton-2025-175877.webp", "9/10", "Completed — Online Album/Movie", "Drama, Adventure, Politics", ""],
    ["Hadestown", "by A.Mitchell", "https://www.acmodasi.in/amdb/images/movie/w360/176/6/hadestown-west-end-cast-2024--1591061.webp", "10/10", "Completed — Online Album", "Action, Adventure, Romance", ""],
    ["The Hunchback of Notre Dame", "by A.Menken and S.Schwartz", "https://paragonstudios.org/wp-content/uploads/2024/06/hunchback.webp", "9/10", "Completed — Online Album/Movie", "Adventure, Romance, Tragedy", ""],
    ["Anastasia", "by S.Flaherty and L.Ahrens", "https://music.stanford.edu/sites/music/files/styles/hs_medium_square_360x360/public/events/localist/anastasia-win27-3_54541349181053.jpg.webp", "9/10", "Completed — Online Album/Movie", "Romance, Adventure, Drama", ""],
    ["Jekyll & Hyde", "by L.Bricusse, F.Wildhorn and S.Cuden", "https://a10.gaanacdn.com/gn_img/albums/Bp1bAynb02/p1bAevzgb0/size_l_1784979707.webp"],
    ["Death Becomes Her", "J.Mattison and N.Carey", "https://www.broadwaysd.com/wp-content/uploads/2026/02/DBH-main-1.webp", "8/10", "Completed — Online Album", "Comedy, Fantasy, Romance", ""],
    ["The Guy Who Didn't Like Musicals", "by StarKid Productions", "https://thumb.wikimedia.org/wikipedia/en/thumb/4/4f/TGWDLM_Poster.jpeg/250px-TGWDLM_Poster.jpeg", "8/10", "Completed — Online Movie", "Sci-fi, Comedy, Romance", ""],
    ["Twisted", "by StarKid Productions", "https://upload.wikimedia.org/wikipedia/en/0/01/Twisted_dvd_cover.png", "9/10", "Completed — Online Movie", "Adventure, Comedy, Romance", ""],
    ["Next to Normal", "by B.Yorkey and T.Kitt", "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/6d/e9/a2/6de9a281-fe79-1dea-d8d6-9141e646b1df/791558462111.jpg/2000x2000bb.webp", "8/10", "Completed — Online Album/Proshot", "Psychological, Drama", ""],
    ["36 Questions", "by C.Littler and E.Winter", "https://thumb.wikimedia.org/wikipedia/en/thumb/3/34/36_Questions_Podcast_Logo.webp/250px-36_Questions_Podcast_Logo.webp", "8/10", "Completed — Online Album", "Romance, Drama, Psychological", ""],
    ["Les Misérables", "by CM.Schönberg and H.Kretzmer", "https://www.broadwaysd.com/wp-content/uploads/2025/04/Les-Mis-main.webp", "8/10", "Completed — Online Album/Movie", "Action, Historical, Tragedy", ""],
    ["Into the Woods", "by S.Sondheim", "https://nhehs.gdst.net/wp-content/uploads/2025/10/into-the-woods-poster-jpg.webp", "7/10", "Completed — Online Album/Movie/Proshot", "Adventure, Fantasy", ""],
    ["Six", "by M.Z.Danielewski", "https://www.kravis.org/wp-content/uploads/2026/04/SIX-The-MusicalF.webp", "9/10", "Completed — Online Album/Proshot", "Historical, Drama, Politics", ""],
    ["Chicago", "by J.Kander and F.Ebb", "https://mediaclature.com/wp-content/uploads/2022/03/Chicago_original_film_art_spo_5000x.webp", "9/10", "Completed — Online Movie", "Action, Drama", ""],
];
const musicalQ = [
    ["The Book of Mormon", "by T.Parker, M.Stone and R.Lopez", "https://broadwayscorecard.com/images/shows/the-book-of-mormon-west-end-2024/poster.webp"],
    ["& Juliet", "by M.Martin", "https://broadwayscorecard.com/images/shows/and-juliet-2022/poster.webp"],
];

const comicsR = [
    ["Red River", "by Shinohara C.", "https://www.acmodasi.in/amdb/images/tv/w360/31/40/red-river-2026-1225017.webp", "10/10", "Completed — Manga", "Fantasy, Adventure, Mature", ""],
    ["Fom Far Away", "by Hikawa K.", "https://i0.wp.com/finalweapon.net/wp-content/uploads/2026/07/from-far-away-teaser.webp", "10/10", "Completed — Manga", "Fantasy, Adventure, Romance", ""],
    ["7 Seeds", "by Tamura Y.", "https://www.manga-news.com/public/images/series/.7seeds-1-pika_large.webp", "10/10", "Completed — Manga", "Sci-fi, Adventure, Survival", ""],
    ["One Husband is Enough", "by SY.Go", "https://s.mfcdn.nl/images/poster/2/60/2607a242ca694e9dad0696e86b9bb7c7.webp", "10/10", "Completed — Manhwa", "Romance, Psychological, Horror", ""],
    ["Trapped/Olgami", "by Haemuri", "https://cdn.anisearch.es/images/manga/cover/62/62350_600.webp", "10/10", "Completed — Manhwa", "Romance, Psychological, Horror", ""],
    ["Villains Are Destined to Die", "by G.Gwon", "https://img.sos-dan.net/720/01K/G/B/Q93JH1CDHDBAGSE1TXMBY.webp", "10/10", "Completed — Manhwa", "Romance, Psychological, Horror", ""],
    ["The Golden Forest", "by Gyeon-Ji, SR.Yun", "https://i.namu.wiki/i/Z_4ZgY-qT14BF9VzgjW4ll31OWbEI2fdkGDqNqIFvOvnfqcz_DB6Bvxr83G4x6DvGhFWhWY6itPbs190xHpfPQ.webp", "10/10", "Completed — Manhwa", "Romance, Adventure, Fantasy", ""],
    ["Greatest State Developer", "by BG.Mun, HM.Lee ", "https://http2.mlstatic.com/D_NQ_NP_839180-MLA112011289908_062026-O.webp", "10/10", "Completed — Manhwa", "Fantasy, Adventure, Comedy", ""],
    ["Painter Who Draws Dungeons", "by O-Sot and Chwimigeuljuui", "https://i.namu.wiki/i/3BNmAjVa7nG_5rJpWDzFyGn-lJTgf9H0T2ITRYi4dGjbt2YYQZIZfoOnwSsUrxipt2LeHMG-fIGWNU03zKiFcQ.webp", "10/10", "Ongoing — Manhwa", "Fantasy, Psychological, Adventure", ""],
    ["44th Survival Period Class", "by SangC", "https://covers.mangatime.net/9e6887a7-3140-4e0e-af3d-0ea40cc7cc26/1f5e6b28a0243eba90aac930687f7cb907f8d7c9_360.webp", "8/10", "Ongoing — Manhwa", "Horror, Survival, Psychological", ""],
    ["Surviving Romance", "by Y.Lee", "https://i.namu.wiki/i/iNb7bdyIWW6pehyiENZWVdjYvQ0iLzMn_JzZhkigCp-0Dlclq5b2Zyg6YEUVSJLw2DoF8ndFYSZxC8mf0Q5ukQ.webp", "10/10", "Completed — Manhwa", "Horror, Survival, Drama", ""],
    ["The Knight and her Emperor", "by Anyeongwonsungi, Gyeoul and He-Yum", "https://i.namu.wiki/i/fqTeuSKrBiCq-4aBRrhvid4qNa3hwijdU1Mvk_LS7qIwTSzigdcFNtU7WqMFQz2qlO6PsOYGK4l4LZqojgj6Mg.webp", "9/10", "Completed — Manhwa", "Adventure, Drama, Romance", ""],
    ["Delicious in Dungeon", "by Kui R.", "https://aniimeshop.com/cdn/shop/files/MANG3124_1024x1024.webp", "9/10", "Completed — Manga", "Fantasy, Adventure, Psychological", ""],
    ["Demon Slayer", "by Gotouge K.", "https://titanhobbygames.com/cdn/shop/files/Demon_Slayer_Vol_1.webp", "10/10", "Completed — Manga", "Action, Adventure, Fantasy", ""],
    ["The Water Dragon's Bride", "by Touma R.", "https://images.kupujemprodajem.com/photos/oglasi/7/94/161512947/big-161512947_69d358a5d67f40-57305730the_water_drago.webp", "10/10", "Completed — Manga", "Fantasy, Adventure, Romance", ""],
    ["Basara", "by Tamura Y.", "https://img.sos-dan.net/720/01K/G/B/BKTH55ZE091E9YJGAHVDW.webp", "10/10", "Completed — Manga", "Fantasy, Adventure, Children", ""],
    ["Tokyo Crazy Paradise", "by Nakamura Y.", "https://covers.mangatime.net/9e6c6781-1d71-4f9f-8f6f-5124278e6367/f3baf9197135efe54a3e63bca8d7ef7641e5c097_360.webp", "8/10", "Completed — Manhwa", "Romance, Action, Adventure", ""],
    ["Primitive Boyfriend", "by Kitafuku Y.", "https://img.sos-dan.net/1200/01K/G/9/BSK77GB3R5NW06ZQ6VWMM.webp", "10/10", "Completed — Manga", "Romance, Fantasy, Adventure", ""],
    ["Why Raeliana Ended Up at the Duke's Mansion", "by Go-Rae", "https://waltscomicshop.com/cdn/shop/files/why-raeliana-ended-up-at-the-dukes-mansion-gn-vol-08-3691649_grande.webp", "8/10", "Completed — Manhwa", "Romance, Fantasy, Drama", ""],
    ["Cheese in the Trap", "by Sunkki", "https://www.manga-news.com/public/images/series/Cheese_in_the_trap_1_kbooks.webp", "9/10", "Completed — Manhwa", "Romance, Psychological, Suspense", ""],
    ["Concubine Walkthrough", "by BongBong", "https://cdn.myanimelist.net/images/manga/2/331192.jpg", "10/10", "Completed — Manhwa", "Romance, Comedy, Sci-fi", ""],
    ["Jack: The American Ghost", "by JH.Han", "https://s4.anilist.co/file/anilistcdn/media/manga/cover/medium/85267-hYAelWb5UZNJ.jpg", "9/10", "Completed — Manhwa", "Romance, Horror, Psychological", ""],
    ["Empress of Another World", "by YY.Lee and SR.Im", "https://covers.mangatime.net/9e0acea0-b5a5-4571-b750-fed66fb5f8d4/2427a6f201db67e3825dc90a741f4b9281596823_1080.webp", "10/10", "Completed — Manhwa", "Romance, Fantasy, Drama", ""],
    ["For Better or For Worse", "by HD.No", "https://covers.mangatime.net/9e1e6c69-4d22-463c-aebf-a80fbfde53ba/de6158cc0464ee9ddc74cab2e7a6b3d79aabba9a_360.webp", "8/10", "Completed — Manhwa", "Romance, Comedy, Fantasy", ""],
    ["I Choose the Emperor Ending", "by SO.Kim", "https://d1ed0vta5mrb00.cloudfront.net/comics/127/thumbnails/134x194_6392ea1e-89a0-4bd5-9ece-6faa3005ad44.jpg", "9/10", "Completed — Manhwa", "Romance, Science fantasy, Adventure", ""],
    ["Within the Villainess", "by Makiburo and Shiraume N.", "https://www.manga-news.com/public/images/series/The_One_Within_the_Villainess_-_Tome_01_-_Meian.webp", "10/10", "Completed — Manga", "Fantasy, Drama, Psychological", ""],
    ["As you Wish Prince", "by Mokgamgi", "https://files.kenmei.co/uploads/manga_series/26978/cover/webp-thumbnail-large-6968ffec27003d76e60cb78523ba3342.webp", "8/10", "Completed — Manhwa", "Romance, Fantasy, Adventure", ""],
    ["Another Typical Fantasy Romance", "by Wolhet", "https://covers.mangatime.net/9e17ac0d-0365-4045-9ff6-ce72d926864b/bd27b947ad5bef4cf2f4855e6b8094f077ba5359_1080.webp", "10/10", "Completed — Manhwa", "Romance, Fantasy, Adventure", ""],
    ["Winter Woods", "by Cosmos", "https://i.namu.wiki/i/cPzL-QW15RCxG0xqJhwg-1XXVZNkPvhdTiQx_67-uZDyIj-Xkh8L-7wjMZpjIGy-DfXknPgy0gd8JFMTLmmBgA.webp", "9/10", "Completed — Manhwa", "Romance, Fantasy, Drama", ""],
    ["Kneel Before Me", "by Sosu", "https://covers.mangatime.net/9e1f04f6-64f9-4ba8-b8ae-a3e0e9f86dc5/b4a23347ffa7c957fb5c098bf08c3b89088e6d5b_1080.webp", "9/10", "Completed — Manhwa", "Romance, Fantasy, Suspense", ""],
    ["1/2 Prince", "by Yu W.", "https://www.manga-news.com/public/images/series/.1_2_Prince_-_Perfect_Edition_T1_-_Komogi_large.webp", "8/10", "Completed — Manga", "Science fantasy, Adventure, Romance", ""],
    ["Glass Mask", "by Miuchi S.", "https://www.acmodasi.in/amdb/images/tv/w360/3/51/glass-mask-2005-1433208.webp", "8/10", "Completed — Manga", "Romance, Drama", ""],
    ["Uzumaki", "by Ito J.", "https://img.sos-dan.net/1200/01K/G/B/GMN2Z8QMW5FNDM8BDHF4K.webp", "9/10", "Completed — Manga", "Horror, Supernatural, Tragedy", ""],
    ["Yakuza Fiancé", "by Konishi A.", "https://blackwells.co.uk/jacket/l/9781685795450.webp", "9/10", "Completed — Manga", "Action, Drama, Psychological", ""],
];
const comicsQ = [
    ["Emperor Hunt", "by Supirang", "https://cdn.anisearch.com/images/manga/cover/86/86163_600.webp"],
    ["Omniscient Reader", "by Singsyong and UMI", "https://animeuknews.net/app/uploads/2024/02/9798400901065.jpg.webp"],
    ["Absolute Regression", "by JP and YH.Jang", "https://i.namu.wiki/i/gziMZubGTnDB5V6OdAnzynFIvaRygHCBJ5T_w-L8Ix7jM_M2xvrpQHPVZcV1pG_HhYei3uCY0HirFH8pbN48HQ.webp"],
    ["Hand Jumper", "by SLEEPACROSS", "https://s.mfcdn.nl/images/poster/b/6d/b6df327b83136b174e1014ad16f37430.webp"],
    ["Undead Unlock", "by Tozuka Y.", "https://revisterianippur.com/wp-content/uploads/2025/01/9791387547677.webp"],
    ["Your Throne", "by Sam", "https://thekmeal.com/wp-content/uploads/2022/09/The_Series.webp"],
    ["Firefly Wedding", "by Tachibana O.", "https://img.sos-dan.net/720/01K/G/9/S7R98P4R9WADCNET4R543.webp"],
    ["The King's Beast", "by Touma R.", "https://www.fumetteriatsutsumi.it/wp-content/uploads/2025/05/The-Kings-Beast-9-450x660.webp"],
    ["Fog Land", "by POGO", "https://covers.mangatime.net/0199c67f-6837-71bc-98b3-7f37a0149778/379e37c93c107cdf01db4252f721bcb3c5579345_1080.webp"],
    ["Shotgun Boy, Sweet Home", "by C.Kim", "https://covers.mangatime.net/9e421672-3de6-40eb-90ff-24a66c574d0a/7ab1df6f461f6e375818afefb0d8bba89039cdb6_1080.webp"],
    ["Pyramid Game", "by Dalgonyak", "https://www.manga-news.com/public/images/dvd/pyramid-game-anime.webp"],
    ["Guardians of the Lamb", "by Juns", "https://i.namu.wiki/i/wML7c-wa-of6Nz-4IZAFBYmsYYFVZe1sNM4jtADdq6zoCkH2XmsoUUjwgtVOwh9ha9zOn1a58JyatZrHqTa9RA.webp"],
    ["Lord of Mysteries", "by Cuttlefish That Loves Diving", "https://asianmoviepulse.com/wp-content/uploads/2026/05/Lord-of-mysteries.webp"],
];

const gameR = [ 
    ["Zelda: Breath of the Wild", "by Nintendo", "https://images.igdb.com/igdb/image/upload/t_cover_big/co3p2d.webp", "9/10", "Completed — Physical Media", "Open World, RPG", ""],  
    ["Zelda: Ocarina of Time", "by Nintendo", "https://s.pacn.ws/1/p/1fz/the-legend-of-zelda-ocarina-of-time-935529.3.webp", "9/10", "Completed — Physical Media", "RPG", ""], 
    ["Fire Emblem: Three Houses", "by Intelligent Systems and Koei Tecmo", "https://cdn.criticdb.com/storage/v1/object/public/gamecards/107750/Fire%20Emblem%20Three%20Houses%20Cover.webp", "10/10", "Completed — Physical Media", "Strategy, RPG", ""], 
    ["Baldur's Gate 3", "by Larian Studios", "https://bg3.wiki/w/images/5/5d/Baldur%27s_Gate_3_Cover_Art_Early_Access.webp", "10/10", "Completed — Online", "Adventure, RPG", ""], 
    ["Slay the Princess", "by Black Tabby Games", "https://images.igdb.com/igdb/image/upload/t_1080p/co501b.webp", "9/10", "Completed — Online", "Visual Novel, Psychological", ""], 
    ["ENA: Dream BBQ", "by ENA team", "https://images.igdb.com/igdb/image/upload/t_original/co62ei.webp", "9/10", "Completed — Online", "Adventure, Surrealism", ""],  
    ["Pokemon: Y", "by Game Freak", "https://images.igdb.com/igdb/image/upload/t_1080p_2x/co1z9m.webp", "10/10", "Completed — Physical Media", "Strategy, RPG", ""],  
    ["Pokemon: Black", "by Game Freak", "https://images.igdb.com/igdb/image/upload/t_cover_big/co1z1x.webp", "10/10", "Completed — Physical Media", "Strategy, RPG", ""],  
    ["Pokemon: Diamond", "by Game Freak", "https://images.igdb.com/igdb/image/upload/t_cover_big/co1zht.webp", "10/10", "Completed — Physical Media", "Strategy, RPG", ""],  
    ["Pokemon: Ruby", "by Game Freak", "https://recomp.gg/media/pokemon-ruby-sapphire/cover-528.585711f254.webp", "10/10", "Completed — Physical Media", "Strategy, RPG", ""],  
    ["Horizon: Zero Dawn", "by Guerilla Games", "https://images.igdb.com/igdb/image/upload/t_original/co90ti.webp", "9/10", "Completed — Physical Media", "Action, Adventure", ""], 
    ["Super Mario Odyssey", "by Nintendo", "https://s.pacn.ws/1/p/1f3/super-mario-odyssey-919891.1.webp", "10/10", "Completed — Physical Media", "Platformer, Adventure", ""],  
    ["Rune Factory 4", "by Marvelous Inc", "https://images.igdb.com/igdb/image/upload/t_cover_big/co40eo.webp", "9/10", "Completed — Online", "RPG", ""], 
    ["Detroit: Become Human", "by Quantic Dream", "https://img.lazcdn.com/g/p/10d7497ef7f0f8108df3983cebf86e9f.jpg_960x960q80.jpg_.webp", "8/10", "Completed — Physical Media", "Adventure, Choice-based", ""], 
    ["Style Savvy: Trendsetters", "by Syn Sophia", "https://images.igdb.com/igdb/image/upload/t_cover_big/co4o3z.webp", "9/10", "Completed — Physical Media", "Simulation, Resource management", ""], 
    ["Untitled Goose Game", "by House House", "https://images.igdb.com/igdb/image/upload/t_original/co1vqc.webp", "10/10", "Completed — Online", "Simulation, Puzzle, Chaos", ""],
    ["Little Big Planet", "by Media Molecule", "https://images.igdb.com/igdb/image/upload/t_cover_big/co4p0f.webp", "9/10", "Completed — Physical Media", "Sandbox", ""],  
    ["Stardew Valley", "by ConcernedApe", "https://images.igdb.com/igdb/image/upload/t_original/co27vj.webp", "9/10", "Completed — Online", "Simulation, Resource management", ""], 
    ["Spore", "by Maxis, EA", "https://assets.games.gg/spore_cover_1826992d24.webp", "9/10", "Completed — Physical Media", "Simulation, Resource management", ""],   
    ["Dead Space", "by Visceral Games", "https://images.igdb.com/igdb/image/upload/t_1080p_2x/cobkv5.webp", "8/10", "Completed — Physical Media/Playthrough", "Horror, Adventure, Shooter", ""],  
    ["Little Nightmares I-II", "by Tarsier Studios", "https://zeroxgames.gg/wp-content/uploads/2025/08/Little-Nightmares-I-II.webp", "9/10", "Completed — Playthrough", "Horror, Platformer", ""],  
    ["Inside", "by Play Dead", "https://nwrucavzqdfvebhiiern.supabase.co/storage/v1/object/public/game_covers/1bc0ad41-4465-4f13-88de-d7b0b43d8213.webp", "9/10", "Completed — Physical Media", "Simulation, Resource management", ""],  
    ["Shinkansen 0", "by Chilla's Art", "https://images.igdb.com/igdb/image/upload/t_original/co7y5z.webp", "9/10", "Completed — Playthrough", "Horror, Puzzle", "Classic of the \"spot the anomaly\" genre. I've watched so many playthroughs of this game I started using them as lullabies. I like this one above the others because it has a clear story, and goal, and the small twists make sense. Very much well-crafted and thought through."],   
];
const gameQ = [
    ["Assasin's Creed: Odyssey", "by Ubisoft", "https://images.igdb.com/igdb/image/upload/t_1080p/co2nul.webp"], 
    ["Octopath Traveler I,II,0", "by Square Enix", "https://www.gdgames.com.au/cdn/shop/files/octopath-traveler-octopath-traveler-ii-bundle-nintendo-switch-gd-games-blake-1.webp"], 
    ["Outer Wilds", "by Mobious Digital", "https://images.igdb.com/igdb/image/upload/t_cover_big/co65ac.webp"], 
    ["Story of Seasons: grand Bazaar", "by Marvelous Inc", "https://cdn.bynogame.com/games/1779833080837573128-8806189466604.webp"], 
    ["Omori", "by Omocat", "https://assets.games.gg/small_omori_cover_cover_32e9017845.webp"], 
    ["Final Fantasy VI,IX", "by Square Enix", "https://static.driffle.com/media-gallery/prod/166551331973332200_Final_Fantasy_VI.webp"], 
    ["Dragon Quest III", "by Square Enix", "https://images.igdb.com/igdb/image/upload/t_original/co8d90.webp"], 
    ["South of Midnight", "by Compulsion Games", "https://nfapi.noobfeed.com/storage/media/27712/south-of-midnight.webp"], 
    ["Dressmaker", "by Cozy Lives", "https://tposegaming.com/wp-content/uploads/2026/09/Dressmaker-Tag-Cover.webp"], 
    ["Stacklands", "by Sokpop Collectives", "https://images.igdb.com/igdb/image/upload/t_original/co4rpb.webp"], 
    ["Red Dead Redemption", "by Rockstar Games", "https://images.igdb.com/igdb/image/upload/t_cover_big/co2lcv.webp"], 
];

const showR = [
    ["Avatar: the Last Airbender", "(2005-2008)", "https://www.acmodasi.in/amdb/images/tv/w360/0/2/avatar-the-last-airbender-2005-1314157.webp", "10/10", "Completed — Physical Media", "Adventure, Fantasy, Family", ""],
    ["MobPsycho 100", "(2016-2022)", "https://www.acmodasi.in/amdb/images/tv/w360/6/70/mob-psycho-100-2016-1308665.webp", "10/10", "Completed — Online", "Comedy, Action, Fantasy", ""],
    ["Doctor Who (S1-S9)", "(2005-2015)", "https://www.acmodasi.in/amdb/images/movie/w360/31/31/doctor-who-the-day-of-the-doctor-2013-140384.webp", "9/10", "Ongoing — Online", "Science fantasy, Adventure, Drama", ""],
    ["Sherlock", "(2010-2017)", "https://www.acmodasi.in/amdb/images/tv/w360/1/98/sherlock-2010-1296803.webp", "8/10", "Completed — Online", "Mystery, Drama, Suspense", ""],
    ["Amphibia", "(2019-2022)", "https://www.acmodasi.in/amdb/images/tv/w360/8/53/amphibia-2019-1322808.webp", "10/10", "Completed — Online", "Fantasy, Adventure, Drama", ""],
    ["The Promised Neverland (S1)", "(2020)", "https://www.acmodasi.in/amdb/images/tv/w360/8/30/the-promised-neverland-2019-1429597.webp", "9/10", "Completed — Online", "Horror, Mystery, Psychological", ""],
    ["Gachiakuta", "(2025)", "https://www.acmodasi.in/amdb/images/tv/w360/25/67/gachiakuta-2025-1315596.webp", "8/10", "Ongoing — Online", "Science fantasy, Actioni, Adventure", ""],
    ["The Legend of Korra", "(2012-2014)", "https://www.acmodasi.in/amdb/images/tv/w360/3/38/the-legend-of-korra-2012-1287380.webp", "9/10", "Completed — Physical Media", "Adventure, Fantasy, Drama", ""],
    ["Zenshu", "(2025)", "https://www.acmodasi.in/amdb/images/tv/w360/24/98/zenshu-2025-1484265.webp", "9/10", "Completed — Online", "Romance, Fantasy, Adventure", ""],
    ["Blood C", "(2011)", "https://www.openingpedia.com/media/animes/bee6be49ac87db8d22fa3d9f.webp", "8/10", "Completed — Online", "Horror, Suspense, Drama", ""],
    ["Toilet-Bound Hanako-kun", "(2020-2025)", "https://www.acmodasi.in/amdb/images/tv/w360/9/52/toilet-bound-hanako-kun-2020-1358440.webp", "9/10", "Completed — Online", "Romance, Fantasy, Comedy", ""],
    ["Demon Slayer:Kimetsu no Yaiba", "(2019-2024)", "https://www.acmodasi.in/amdb/images/movie/w360/80/24/demon-slayer-kimetsu-no-yaiba-mt-natagumo-arc-2021-1017469.webp", "9/10", "Completed — Online", "Action, Fantasy, Suspense", ""],
    ["The Twilight Zone", "(1959-1964)", "https://www.acmodasi.in/amdb/images/tv/w360/0/63/the-twilight-zone-1959-1305853.webp", "8/10", "Completed — Online", "Sci-fi, Drama, Suspense", "Some are gold, some others I have yet to watch."],
    ["Star vs the Forces of Evil", "(2015-2019)", "https://media.ipetitions.com/media/petitions/2026/9/902e8d0a-bd9c-44bd-9c69-c077721edf43.webp", "9/10", "Completed — Online", "Fantasy, Comedy, Romance", ""],
    ["Over the Garden Wall", "(2014)", "https://www.acmodasi.in/amdb/images/tv/w360/6/16/over-the-garden-wall-2014-1454497.webp", "9/10", "Completed — Online", "Fantasy, Adventure", "Dante's Inferno for kids."],
    // ["Amnesia", "(2013)", "https://www.openingpedia.com/media/animes/1026f21c183b9588665fe78d.webp", "7/10", "Completed — Online", "Romance, Fantasy, Tragedy", ""],
    ["Akudama Drive", "(2020)", "https://www.manga-news.com/public/images/dvd/Akudama_Drive_anime-visual-2.webp", "8/10", "Completed — Online", "Science Fantasy, Action, Romance", ""],
    ["Fruit Basket", "(2019-2021)", "https://www.arthipo.com/image/cache/catalog/poster/anime/1-699/anime330-fruits-basket-anime-manga-poster-779x1100.webp", "9/10", "Completed — Online", "Romance, Fantasy, Comedy", "One of my favorite heroines of all times.\n\nI could write a whole essay on how kindness and forgiveness are underrated character traits for strong female characters."],
    ["Mermaid Melody: Pitchi Pitchi Pitch", "(2003-2004)", "https://cdn.suruga-ya.com/database/pics_webp/game/128013939.jpg.webp", "8/10", "Completed — Online", "Romance, Fantasy, Drama", ""],
    ["Tokyo Mew Mew", "(2002-2003)", "https://www.openingpedia.com/media/animes/7f5fd96ef9cc3e823627ddcf.webp", "7/10", "Completed — Online", "Romance, Fantasy, Drama", ""],
    // ["Shugo Chara!", "(2007-2008)", "https://www.arthipo.com/image/cache/catalog/poster/anime/1898-2381/anime2254-shugo-chara-anime-manga-poster-796x1100.webp"],
    ["Pretear", "(2001)", "https://media.upflix.pl/renditions/1092530/v0/poster_detail@1.webp", "8/10", "Completed — Online", "Romance, Fantasy, Comedy", ""],
    ["UFO Baby", "(1998-2002)", "https://cdn.suruga-ya.com/database/pics_webp/game/128001059.jpg.webp", "9/10", "Completed — Online", "Science-fantasy, Comedy, Romance", ""],
];
const showQ = [
    ["Blood +", "(2005-2006)", "https://cdn.myanimelist.net/images/anime/10/10183l.webp"],
    ["Fullmetal Alchemist: Brotherhood", "(2009-2010)", "https://noahsbarks.com/wp-content/uploads/2024/09/fma-brotherhood-683x1024.webp"],
    // ["Better Call Saul", "(2015-2022)"],
    ["Severance", "(2022)", "https://www.acmodasi.in/amdb/images/tv/w360/9/53/severance-2022-1286356.webp"],
    ["Bye Bye, Earth", "(2024-2025)", "https://www.manga-news.com/public/images/dvd/bye-bye-earth-saison-2-anime.webp"],
    ["Trigun Stampede", "(2023)", "https://cdn.animenewsnetwork.com/thumbnails/max600x600/cms/news.8/229844/trigun-stargaze-english.jpg.webp"],
    ["The Melancholy of Haruhi Suzumiya", "(2006-2009)", "https://i.namu.wiki/i/-me2Beqxs-5Qh9Ybxuk5jz50BaABWwxF_icChFGDpf4vDJGjl8FFwO-uVizsaEXikqHN-gdAilliHNgURC-F4w.webp"],
    ["Jaadugar", "(2026)", "https://storage.googleapis.com/studio-design-asset-files/projects/wQOVen8VWD/s-4117x5819_v-frms_webp_825e2831-f54e-4960-90e4-14f6e996dbf2_regular.webp"],
    ["Code Geass: Lelouch of the Rebellion", "(2006-2008)", "https://www.manga-news.com/public/images/dvd/Code-Geass-trilogie-film-2-visual.webp"],
    ["Link Click", "(2021)", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRonN9lJwMc4dTYd6-4_33FikIPIyeUaFa4HYbwOhZvlovn_B0FZZrEpnX&s=10"],
    ["Puella Magi Madoka Magica", "(2011)", "https://ramenparados.com/wp-content/uploads/2025/03/Puella_Magi_Madoka_Magica.webp"],
    ["Cowboy Bebop", "(1998-1999)", "https://niewmedia.com/wp-content/uploads/2026/10/74963f2577298decb5134db520ca5cc9-905x1280.webp"],
];


const floatingTitle = document.createElement("div");
floatingTitle.className = "floatingTitle";

document.body.appendChild(floatingTitle);

function addFloatingTitle(element, title) {

    element.addEventListener("mouseenter", () => {
        floatingTitle.innerText = title;
        floatingTitle.classList.add("visible");
    });

    element.addEventListener("mousemove", (e) => {
        floatingTitle.style.left = `${e.clientX}px`;
        floatingTitle.style.top = `${e.clientY - 50}px`;
    });

    element.addEventListener("mouseleave", () => {
        floatingTitle.classList.remove("visible");
    });
}

function mediaSection(section = 0) {
    
    document.getElementById("contentMatter").style.marginRight = "6.85vw";
    document.getElementById("contentMatter").style.marginLeft = "6.5vw";

    document.getElementById("contentMatter").style.width = "79.4vw";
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
        
        addFloatingTitle(img, file[0]);

        document.getElementById("queueImage").appendChild(img);
    });
    mediaR.forEach((file, i) => {
        const list = document.createElement("ul");

        list.innerText = `> ${file[0]}`;

        list.addEventListener("click", () => {
            mediaReview(file);
        });

        document.getElementById("reviewLinks").appendChild(list);

        const img = document.createElement("img");
        img.src = file[2];
        
        img.className = "rqImg";
        img.id = `reviewImg${i}`;

        addFloatingTitle(img, file[0]);
        
        img.addEventListener("click", () => {
            mediaReview(file);
        });

        document.getElementById("reviewImage").appendChild(img);

    });
}


// function backToAll(){ 
//     document.getElementById("mediaOptionChoice").style.backgroundImage = "url(https://media2.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cm9rZG0zM2w1MnUzc3I0dnlubDM2eGQxaDN2aGc5OG5sa2RmNWV3bSZlcD12MV9zdGlja2Vyc19yZWxhdGVkJmN0PXM/e5Sm1mk2alacB3DuFZ/giphy.webp)"; 
//     document.getElementById("mediaChoices").style.display = "grid"; 
//     document.getElementById("mediaOptionsContent").style.display = "none";  
//     document.getElementById("backBtnMedia").style.display = "none"; 
//     document.getElementById("topPage").style.display = "none"; 
//     document.getElementById("mediaContent").style.display = "none"; 

//     document.getElementById("contentMatter").style.marginBottom = "0";

//     document.getElementById("backBtnMedia").onclick = () => { backToAll(); };
//     document.getElementById("mediaOptionChoice").onclick = () => { backToAll(); };
// }

// backToAll();



function mediaReview(file) {
    document.getElementById("contentMatter").style.width = "78vw";
    document.getElementById("contentMatter").style.marginBottom = "10vh";
    document.getElementById("topPage").style.display = "block"; 
    document.getElementById("topPage").style.marginTop = "10vh";  
    document.getElementById("review_content").style.display = "grid"; 

    document.getElementById("mediaChoices").style.display = "none";  
    document.getElementById("mediaContent").style.display = "none";     
    document.getElementById("mediaOptionsContent").style.display = "grid";  
    document.getElementById("backBtnMedia").style.display = "block";  
    document.getElementById("contentTopic").style.fontSize = "16px"; 
    // document.getElementById("navReviews").style.marginTop = "0.1vh"; 
    
    document.querySelectorAll('.betweenPgsBtn').forEach(button => {
        button.style.fontSize = "0.75vw";
        button.style.width = "8vw";
    });

    if (document.getElementById("same_button").innerText.trim().toLowerCase() === "books") {
        document.getElementById("same_button").href = "/public/storyPages/reviews_books.html";
        document.getElementById("back_button").href = "/public/storyPages/reviews_books.html";
    }
    else if (document.getElementById("same_button").innerText.trim().toLowerCase() === "movies") {
        document.getElementById("same_button").href = "/public/storyPages/reviews_movies.html";
        document.getElementById("back_button").href = "/public/storyPages/reviews_movies.html";
    }
    else if (document.getElementById("same_button").innerText.trim().toLowerCase() === "musicals") {
        document.getElementById("same_button").href = "/public/storyPages/reviews_musicals.html";
        document.getElementById("back_button").href = "/public/storyPages/reviews_musicals.html";
    }
    else if (document.getElementById("same_button").innerText.trim().toLowerCase() === "comics") {
        document.getElementById("same_button").href = "/public/storyPages/reviews_comics.html";
        document.getElementById("back_button").href = "/public/storyPages/reviews_comics.html";
    }
    else if (document.getElementById("same_button").innerText.trim().toLowerCase() === "games") {
        document.getElementById("same_button").href = "/public/storyPages/reviews_games.html";
        document.getElementById("back_button").href = "/public/storyPages/reviews_games.html";
    }
    else if (document.getElementById("same_button").innerText.trim().toLowerCase() === "shows") {
        document.getElementById("same_button").href = "/public/storyPages/reviews_shows.html";
        document.getElementById("back_button").href = "/public/storyPages/reviews_shows.html";
    }

    // if (file[6] == null) return;


    // Third attribute: Image
    document.getElementById("review_image").innerHTML =
        `<img src="${file[2]}" class="review_img">`;

    // First attribute: Title
    document.getElementById("review_title").innerText = file[0] || "" ;

    // Second attribute: Subtitle
    document.getElementById("review_sub").innerText = file[1] || "" ;

    // Fourth attribute: Grade
    document.getElementById("review_grade").innerText = file[3] || "" ;
    
    // Fourth attribute: Status
    document.getElementById("review_status").innerText = file[4] || "" ;

    // Fourth attribute: Tags
    document.getElementById("review_tags").innerText = file[5] || "" ;

    // Fifth attribute: Text
    document.getElementById("review_text").innerText = file[6] || "Review coming soon!";
}

// function listRef(choice = 0){
//     window.location.href = "/public/storyPages/reviews_lists.html?choice=" + choice;
// }

//     const params = new URLSearchParams(window.location.search);
//     const choiceList = Number(params.get("choice") ?? 0);


function listChoices(choice = 0){
    // window.location.href = "reviews_lists.html";  
    document.getElementById("contentMatter").style.marginRight = "6.85vw";
    document.getElementById("contentMatter").style.marginLeft = "6.5vw";
    document.getElementById("contentMatter").style.width = "79.4vw";
    document.getElementById("contentMatter").style.marginBottom = "10vh";

    document.getElementById("mediaChoices").style.display = "none";  
    document.getElementById("listMatter").style.display = "block";  
    document.getElementById("backBtnMedia").style.display = "block";  
    document.getElementById("mediaBtnLink").href = "/public/storyPages/stories_mediaReviews.html";
    
    // document.getElementById("listContent").innerHTML = "";

    let listTitle;
    let thisList;
    let listDesc;

    switch (choice) {
        case 0:
            listTitle = "Horror Romance";  
            listDesc = "Either the world is horrific or the love interest is.";
            thisList = "horror rom";
            break;
        case 1:
            listTitle = "Unconventional Male Lead";  
            listDesc = "Tired of the same-looking love interests? These men are out of the norm!";
            thisList = "unconventional ml";
            break;
        case 2:
            listTitle = "Childcare";  
            listDesc = "Kids going on adventures, and maybe finding family along the way."
            thisList = "childcare";
            break;
        case 3:
            listTitle = "Tribal Civilizations";  
            listDesc = "From prehistoric to apocalyptic times, there's something about tribes that is so very human.";
            thisList = "tribal";
            break;
        case 4:
            listTitle = "Unique Plot";  
            listDesc = "Stories with fresh and original concepts.";
            thisList = "unique";
            break;
        case 5:
            listTitle = "Hate-to-Love";  
            listDesc = "Starts with the couple hating and bickering until love blooms.";
            thisList = "hate love";
            break;
        default:
            listTitle = "not found";
            listDesc = "";
            thisList = "";
            break;
    }
    
    document.getElementById("listTitle").textContent = listTitle; 
    document.getElementById("listDesc").textContent = listDesc; 
    
    let chosenList = lists.filter(file => file[0] === thisList);

    listContent.replaceChildren();

    chosenList.forEach(file => {

        const item = document.createElement("div");
        item.classList.add("listItem");

        item.innerHTML = `
            <img src="${file[3]}" alt="${file[1]}">
            <div>
                <h2>${file[1]}</h2>
                <p>${file[2]}</p>
                <p>${file[4]}</p>
            </div>
        `;

        listContent.appendChild(item);
    });
}  

function redirection(){
    window.location.href = "/public/storyPages/stories_juniperArchives.html";  
}
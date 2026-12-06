/* Code by fancy */

function artPage(){
    window.location.href = '/public/artPage.html';
    return false;
}
function storiesPage(){
    window.location.href = '/public/storiesPage.html';
    return false;
}
function programmingPage(){
    window.location.href = '/public/programmingPage.html';
    return false;
}
function mePage(){
    window.location.href = '/public/personalPage.html';
    return false;
}

let x = 0;
let y = 0;

function selectRight(){
    y = 1;
    switch(x) {
        case 0:
            document.getElementById("selectArt").style.borderColor = "var(--colorSelection)";
            document.getElementById("artDiv").style.marginTop = "-10px"; 
            document.getElementById("selectMe").style.borderColor = "transparent";
            document.getElementById("meFrame").style.marginTop = "";   
            x = x + 1;
            break;
        case 1:
            document.getElementById("selectStories").style.borderColor = "var(--colorSelection)";
            document.getElementById("storiesDiv").style.marginTop = "-20px";    
            document.getElementById("selectArt").style.borderColor = "transparent";
            document.getElementById("artDiv").style.marginTop = ""; 
            x = x + 1;
            break;
        case 2:
            document.getElementById("selectProgramming").style.borderColor = "var(--colorSelection)";
            document.getElementById("programmingDiv").style.marginTop = "-20px";  
            document.getElementById("selectStories").style.borderColor = "transparent";
            document.getElementById("storiesDiv").style.marginTop = "";   
            x = x + 1;
            break;
        case 3:
            document.getElementById("selectMe").style.borderColor = "var(--colorSelection)";
            document.getElementById("meFrame").style.marginTop = "-20px"; 
            document.getElementById("selectProgramming").style.borderColor = "transparent";
            document.getElementById("programmingDiv").style.marginTop = "";    
            x = 0;
            break; 
        default:
            x = 0;       
    }
}

function selectLeft(){
    y = 1;
    switch(x) {
        case 0:            
            document.getElementById("selectArt").style.borderColor = "transparent";
            document.getElementById("artDiv").style.marginTop = ""; 
            document.getElementById("selectMe").style.borderColor = "var(--colorSelection)";
            document.getElementById("meFrame").style.marginTop = "-20px";            
            x = 4;
            break; 
        case 1:
            document.getElementById("selectArt").style.borderColor = "transparent";
            document.getElementById("artDiv").style.marginTop = ""; 
            document.getElementById("selectMe").style.borderColor = "var(--colorSelection)";
            document.getElementById("meFrame").style.marginTop = "-20px";    
            x = 4;
            break;
        case 2:
            document.getElementById("selectStories").style.borderColor = "transparent";
            document.getElementById("storiesDiv").style.marginTop = ""; 
            document.getElementById("selectArt").style.borderColor = "var(--colorSelection)";
            document.getElementById("artDiv").style.marginTop = "-10px";    
            x = x-1;
            break;
        case 3:
            document.getElementById("selectProgramming").style.borderColor = "transparent";
            document.getElementById("programmingDiv").style.marginTop = ""; 
            document.getElementById("selectStories").style.borderColor = "var(--colorSelection)";
            document.getElementById("storiesDiv").style.marginTop = "-20px";    
            x = x-1;
            break;
        case 4:
            document.getElementById("selectMe").style.borderColor = "transparent";
            document.getElementById("meFrame").style.marginTop = ""; 
            document.getElementById("selectProgramming").style.borderColor = "var(--colorSelection)";
            document.getElementById("programmingDiv").style.marginTop = "-20px";    
            x = x-1;
            break; 
        default:
            x = 0;       
    }
}

function selectEnter(){
    if( y > 0){
        switch(x) {
            case 1:
                window.location.href = '/public/artPage.html';
                return false;
                break;
            case 2:
                window.location.href = '/public/storiesPage.html';
                return false;
                break;
            case 3:
                window.location.href = '/public/programmingPage.html';
                return false;
                break;
            case 4:
                window.location.href = '/public/personalPage.html';
                return false;
                break; 
            case 0:
                window.location.href = '/public/personalPage.html';
                return false;
                break; 
            default:
                break;       
        }
    }
}

document.getElementById("rightBtn").addEventListener('click', async () => {   
    selectRight();
})
document.getElementById("leftBtn").addEventListener('click', async () => {   
    selectLeft()
})
document.getElementById("upBtn").addEventListener('click', async () => {       
    selectRight();
})
document.getElementById("downBtn").addEventListener('click', async () => {   
    selectLeft()
})

let darkC = true;

document.getElementById("lightBtn").addEventListener('click', async () => {   
    if (darkC == true){
        document.querySelector(':root').style.setProperty('--colorMain', '#a04c67');
        document.querySelector(':root').style.setProperty('--colorAccent', '#ffdaec');
        document.querySelector(':root').style.setProperty('--colorAccentException', '#1b321e');
        // document.querySelector(':root').style.setProperty('--colorMainGame', '#4f8661');
        document.querySelector(':root').style.setProperty('--colorMainGame', '#a04c67');
        document.querySelector(':root').style.setProperty('--colorGameGlow', 'oklch(from var(--colorMainGame) calc(l - 0.6) c h)');
        // document.querySelector(':root').style.setProperty('--colorGameBG', '#315242');
        document.querySelector(':root').style.setProperty('--colorGameBG', '#300e18');
        document.querySelector(':root').style.setProperty('--colorLightBG', 'oklch(from var(--colorMainGame) calc(l - 0.23) c h)');
        document.querySelector(':root').style.setProperty('--colorLighterBG', 'oklch(from var(--colorLightBG) calc(l + 0.03) c h)');
        darkC = false;
        // document.getElementById("lightBtn").style.display = "inline-block"; 
        // document.getElementById("darkBtn").style.display = "none"; 
    }else{
        document.querySelector(':root').style.setProperty('--colorMain', '');
        document.querySelector(':root').style.setProperty('--colorAccent', '');
        document.querySelector(':root').style.setProperty('--colorAccentException', '');
        document.querySelector(':root').style.setProperty('--colorMainGame', '');
        document.querySelector(':root').style.setProperty('--colorGameGlow', '');
        document.querySelector(':root').style.setProperty('--colorGameBG', '');
        document.querySelector(':root').style.setProperty('--colorLightBG', '');
        document.querySelector(':root').style.setProperty('--colorLighterBG', '');
        // document.getElementById("lightBtn").style.display = "none"; 
        // document.getElementById("darkBtn").style.display = "inline-block"; 
        darkC = true;
    }
})

// let popUp = true;

// function warningPopup(){
//     if (popUp){        
//         document.getElementById("rPopUp").style.display = "block";
//     }
//     document.getElementById("rWarningBtn").onclick = () => {
//         document.getElementById("rPopUp").style.display = "none";
//         popUp = false;
//     }
// }
// document.getElementById("rWarningBtn").addEventListener('click', async () => {   
//     document.getElementById("rPopUp").style.display = "none";
// })

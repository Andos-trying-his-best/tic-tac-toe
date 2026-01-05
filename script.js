const topleft = document.getElementById("topleft");
const topmiddle = document.getElementById("topmiddle");
const topright = document.getElementById("topright");
const midmiddle = document.getElementById("midmiddle");
const midleft = document.getElementById("midleft");
const midright = document.getElementById("midright");
const lowleft = document.getElementById("bottomleft");
const lowmiddle = document.getElementById("bottommiddle");
const lowright = document.getElementById("bottomright");
const app = document.getElementById("app");
const button = document.getElementById("button");

let rowcountermax = 7;
let rowcounter = 0;
let playtracker = 1;
let playcount = 0;

//possible win combos
//[1,16,256]

//top row
let s11,s12,s13 = false;
let b11,b12,b13 = false;

//midrow
let s21,s22,s23 = false;
let b21,b22,b23 = false;

//toprow
let s31,s32,s33 = false;
let b31,b32,b33 = false;

let bluemoveslog = [];
let pinkmoveslog = [];

topleft.addEventListener("click",()=>{
    let identifier = topleft;
    console.log(playtracker)
    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s11 = true;
    b11 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s11== true && s12 ==true && s13==true){
            console.log("won");
        }else if(s11==true && s22==true && s33==true){
            console.log("won");
        }else if(s11==true && s21==true && s31==true){
            console.log("win");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
        s11 = false;
        b11 = true;

        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b11== true && b12 ==true && b13==true){
            console.log("won");
        }else if(b11==true && b22==true && b33==true){
            console.log("won");
        }else if(b11==true && b21==true && b31==true){
            console.log("win");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})
topmiddle.addEventListener("click",()=>{
    let identifier = topmiddle;
    console.log(playtracker)
    //rowcounter = rowcounter + counter;
   if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s12 = true;
    b12 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s11== true && s12 ==true && s13==true){
            console.log("won");
        }else if(s12==true && s22==true && s32==true){
            console.log("won");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
    s12 = false;
    b12 = true;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b11== true && b12 ==true && b13==true){
            console.log("won");
        }else if(b12==true && b22==true && b32==true){
            console.log("won");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})
topright.addEventListener("click",()=>{
    let identifier = topright;

    console.log(playtracker)
    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s13 = true;
    b13 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s11== true && s12 ==true && s13==true){
            console.log("won");
        }else if(s13==true && s23==true && s33==true){
            console.log("won");
        }else if(s13==true && s22==true && s31==true){
            console.log("won");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
    s13 = false;
    b13 = true;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b11== true && b12 ==true && b13==true){
            console.log("won");
        }else if(b13==true && b23==true && b33==true){
            console.log("won");
        }else if(b13==true && b22==true && b31==true){
            console.log("won");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})



midleft.addEventListener("click",()=>{
    let identifier = midleft;
    console.log(playtracker)

    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s21 = true;
    b21 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s21== true && s22 ==true && s23==true){
            console.log("won");
        }else if(s11==true && s21==true && s31==true){
            console.log("win");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
    s21 = false;
    b21 = true;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b21== true && b22 ==true && b23==true){
            console.log("won");
        }else if(b11==true && b21==true && b31==true){
            console.log("win");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})
midmiddle.addEventListener("click",()=>{
    let identifier = midmiddle;
    console.log(playtracker)

    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s22 = true;
    b22 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s21== true && s22 ==true && s23==true){
            console.log("won");
        }else if(s11==true && s22==true && s33==true){
            console.log("won");
        }else if(s12==true && s22==true && s32==true){
            console.log("won");
        }else if(s13==true && s22==true && s31==true){
            console.log("won");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
    s22 = false;
    b22 = true;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b21== true && b22 ==true && b23==true){
            console.log("won");
        }else if(b11==true && b22==true && b33==true){
            console.log("won");
        }else if(b12==true && b22==true && b32==true){
            console.log("won");
        }else if(b13==true && b22==true && b31==true){
            console.log("won");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})
midright.addEventListener("click",()=>{
    let identifier = midright;
    console.log(playtracker)

    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s23 = true;
    b23 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s21== true && s22 ==true && s23==true){
            console.log("won");
        }else if(s13==true && s23==true && s33==true){
            console.log("won");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
    s23 = false;
    b23 = true;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b21== true && b22 ==true && b23==true){
            console.log("won");
        }else if(b13==true && b23==true && b33==true){
            console.log("won");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})



lowleft.addEventListener("click",()=>{
    let identifier = lowleft;
    console.log(playtracker)

    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s31 = true;
    b31 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s31== true && s32 ==true && s33==true){
            console.log("won");
        }else if(s11==true && s21==true && s31==true){
            console.log("win");
        }else if(s13==true && s22==true && s31==true){
            console.log("won");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
    s31 = false;
    b31 = true;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b31== true && b32 ==true && b33==true){
            console.log("won");
        }else if(b11==true && b21==true && b31==true){
            console.log("win");
        }else if(b13==true && b22==true && b31==true){
            console.log("won");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})
lowmiddle.addEventListener("click",()=>{
    let identifier = lowmiddle;
    console.log(playtracker)

    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s32 = true;
    b32 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s31== true && s32 ==true && s33==true){
            console.log("won");
        }else if(s12==true && s22==true && s32==true){
            console.log("won");
        }

        playtracker++;

    }else{
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";
    s32 = false;
    b32 = true;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b31== true && b32 ==true && b33==true){
            console.log("won");
        }else if(b12==true && b22==true && b32==true){
            console.log("won");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})
lowright.addEventListener("click",()=>{
    let identifier = lowright;
    console.log(playtracker)

    //rowcounter = rowcounter + counter;
    if(playtracker % 2 !== 0){
        bluemoveslog.push(identifier);
        identifier.style.backgroundColor = "#372dbd";
    s33 = true;
    b33 = false;
        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(s31== true && s32 ==true && s33==true){
            console.log("won");
        }else if(s11==true && s22==true && s33==true){
            console.log("won");
        }else if(s13==true && s23==true && s33==true){
            console.log("won");
        }

        playtracker++;

    }else{
    s33 = false;
    b33 = true;
        pinkmoveslog.push(identifier);
        identifier.style.backgroundColor = "#bd2d92ff";

        //only possible win conditions are [1,16,256] and [1,2,4] and [1,4,64]
         //check if [1,16,256] = true;
        if(b31== true && b32 ==true && b33==true){
            console.log("won");
        }else if(b11==true && b22==true && b33==true){
            console.log("won");
        }else if(b13==true && b23==true && b33==true){
            console.log("won");
        }

        playtracker++;

    }
    glower();
draw();
    identifier.style.pointerEvents = "none";
})

function glower(){
    if(s11==true && s12==true && s13==true){
        topleft.style.boxShadow = "0 0 10px white";
        topmiddle.style.boxShadow = "0 0 10px white";
        topright.style.boxShadow = "0 0 10px white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b11==true && b12==true && b13==true){
        topleft.style.boxShadow = "0 0 10px white";
        topmiddle.style.boxShadow = "0 0 10px white";
        topright.style.boxShadow = "0 0 10px white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(s21==true && s22==true && s23==true){
        midleft.style.boxShadow = "0 0 10px white";
        midmiddle.style.boxShadow = "0 0 10px white";
        midright.style.boxShadow = "0 0 10px white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b21==true && b22==true && b23==true){
        midleft.style.boxShadow = "0 0 10px white";
        midmiddle.style.boxShadow = "0 0 10px white";
        midright.style.boxShadow = "0 0 10px white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        }); //correct so far
    }else if(s31==true && s32==true && s33==true){
        lowleft.style.boxShadow = "0 0 10px  white";
        lowmiddle.style.boxShadow = "0 0 10px white";
        lowright.style.boxShadow = "0 0 10px white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b31==true && b32==true && b33==true){
        lowleft.style.boxShadow = "0 0 10px white";
        lowmiddle.style.boxShadow = "0 0 10px white";
        lowright.style.boxShadow = "0 0 10px white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(s11==true && s22==true && s33==true){
        topleft.style.boxShadow = "0 0 10px white";
        midmiddle.style.boxShadow = "0 0 10px white";
        lowright.style.boxShadow = "0 0 10px white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b11==true && b22==true && b33==true){
        topleft.style.boxShadow = "0 0 10px white";
        midmiddle.style.boxShadow = "0 0 10px white";
        lowright.style.boxShadow = "0 0 10px white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });//oh..kay
    }else if(s13==true && s22==true && s31==true){
        topright.style.boxShadow = "0 0 10px white";
        midmiddle.style.boxShadow = "0 0 10px white";
        lowleft.style.boxShadow = "0 0 10px white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b13==true && b22==true && b31==true){
        topright.style.boxShadow = "0 0 10px  white";
        midmiddle.style.boxShadow = "0 0 10px white";
        lowleft.style.boxShadow = "0 0 10px white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(s11==true && s21==true && s31==true){
        topleft.style.boxShadow = "0 0 10px  white";
        midleft.style.boxShadow = "0 0 10px white";
        lowleft.style.boxShadow = "0 0 10px white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b11==true && b21==true && b31==true){
        topleft.style.boxShadow = "0 0 10px  white";
        midleft.style.boxShadow = "0 0 10px white";
        lowleft.style.boxShadow = "0 0 10px white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(s12==true && s22==true && s32==true){
        topmiddle.style.boxShadow = "0 0 10px  white";
        midmiddle.style.boxShadow = "0 0 10px  white";
        lowmiddle.style.boxShadow = "0 0 10px  white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b12==true && b22==true && b32==true){
        topmiddle.style.boxShadow = "0 0 10px  white";
        midmiddle.style.boxShadow = "0 0 10px  white";
        lowmiddle.style.boxShadow = "0 0 10px  white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(s13==true && s23==true && s33==true){
        topright.style.boxShadow = "0 0 10px  white";
        midright.style.boxShadow = "0 0 10px  white";
        lowright.style.boxShadow = "0 0 10px  white";
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }else if(b13==true && b23==true && b33==true){
        topright.style.boxShadow = "0 0 10px  white";
        midright.style.boxShadow = "0 0 10px  white";
        lowright.style.boxShadow = "0 0 10px  white";
        bluemoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }
}

function draw(){
    if(playtracker==10){
        bluemoveslog.forEach((identifier)=>{
            identifier.style.filter = "grayscale(100)";
            identifier.style.backgroundColor = "#2b2b2bab";
        });
        pinkmoveslog.forEach((identifier)=>{
        identifier.style.filter = "grayscale(100)";
        identifier.style.backgroundColor = "#2b2b2bab";
        });
    }
}

//set timeout for this function
function resetgame(){
    location.reload(); 
}

button.addEventListener("click",()=>{
    resetgame();
})


/*
function row1counter(){

}


function plays(){

}



/*
let tracker = 0;
let counter = 0;
let winconfirmer1 = 0;
let winconfirmer2 = 0;
topleft.addEventListener("click",()=>{
    counter=1;
    topleft.style.pointerEvents = "none";
    let identifier = topleft;
    play(identifier,counter);
})
topmiddle.addEventListener("click",()=>{
    counter=2;
    topmiddle.style.pointerEvents = "none";
    let identifier = topmiddle;
    play(identifier,counter);
})
topright.addEventListener("click",()=>{
    counter=4;
    topright.style.pointerEvents = "none";
    let identifier = topright;
    play(identifier,counter);
})


midmiddle.addEventListener("click",()=>{
    counter=16;
    midmiddle.style.pointerEvents = "none";
    let identifier = midmiddle;
    play(identifier,counter);
})
midleft.addEventListener("click",()=>{
    counter=8;
    midleft.style.pointerEvents = "none";
    let identifier = midleft;
    play(identifier,counter);
})
midright.addEventListener("click",()=>{
    counter=32;
    midright.style.pointerEvents = "none";
    let identifier = midright;
    play(identifier,counter);
})


lowleft.addEventListener("click",()=>{
    counter=64;
    lowleft.style.pointerEvents = "none";
    let identifier = lowleft;
    play(identifier,counter);
})
lowmiddle.addEventListener("click",()=>{
    counter=128;
    lowmiddle.style.pointerEvents = "none";
    let identifier = lowmiddle;
    play(identifier,counter);
})
lowright.addEventListener("click",()=>{
    counter=256;
    lowright.style.pointerEvents = "none";
    let identifier = lowright;
    play(identifier,counter);
})

let block = [];
/*
const wins = [
  1 + 2 + 4,        // top row
  8 + 16 + 32,      // middle row
  64 + 128 + 256,   // bottom row

  1 + 8 + 64,       // left column
  2 + 16 + 128,     // middle column
  4 + 32 + 256,     // right column

  1 + 16 + 256,     // diagonal
  4 + 16 + 64,       // diagonal
]; */

const wins = [(1,2,4)(8,16,3)]

let blockwinb = [];

function play(identifier,counter){

//win logic run block, check, run block check, run block check, etc etc
if(tracker==1){
    //check if win, if not return false
    identifier.style.backgroundColor = "#372dbd";
    tracker++;
    blockwinb.push(counter);
    if(blockwinb.includes(wins)){
        console.log("win somewhere")
    }
}else if(tracker==2){
    //check if win, if not return false
    identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
    blockwinp.push(counter);
}else if(tracker==3){
    //check if win, if not return false
    identifier.style.backgroundColor = "#372dbd";
            tracker++;
    blockwinb.push(counter);
    if(blockwinb.includes(wins)){
        console.log("win somewhere")
    }
}else if(tracker==4){
    //check if win, if not return false
    identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
    blockwinp.push(counter);
}else if(tracker==5){
    //check if win, if not return false
    identifier.style.backgroundColor = "#372dbd";
            tracker++;
    blockwinb.push(counter);
    if(blockwinb.includes(wins)){
        console.log("win somewhere")
    }
}else if(tracker==6){
    //check if win, if not return false
    identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
    blockwinp.push(counter);
}else if(tracker==7){
    //check if win, if not return false
    identifier.style.backgroundColor = "#372dbd";
            tracker++;
    blockwinb.push(counter);
    if(blockwinb.includes(wins)){
        console.log("win somewhere")
    }
}else if(tracker==8){
    //check if win, if not return false
    identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
    blockwinp.push(counter);
}else if(tracker==9){
    //check if win, if not return false
    identifier.style.backgroundColor = "#372dbd";
            tracker++;
    blockwinb.push(counter);
    if(blockwinb.includes(wins)){
        console.log("win somewhere")
    }
}

}













/*
function player(counter,identifier){
    console.log(tracker)
    if(tracker==0){
        if(counter==1||2||4){
            identifier.style.backgroundColor = "#372dbd";
            tracker++;

        }
    }else if(tracker==1){
        if(counter!=block){
            identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
            winconfirmer2 = counter + winconfirmer2;
        }
    }else if(tracker==2){
        if(counter!=block){
            identifier.style.backgroundColor = "#372dbd";
            tracker++;
            winconfirmer1 = counter + winconfirmer1;
        }
    }else if(tracker==3){
        if(counter!=block){
            identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
            winconfirmer2 = counter + winconfirmer2;
        }
    }else if(tracker==4){
        if(counter!=block){
            identifier.style.backgroundColor = "#372dbd";
            tracker++;
            winconfirmer1 = counter + winconfirmer1;
        if (wins.includes(winconfirmer1)) {
            console.log("won");
        }
        }
    }else if(tracker==5){
        if(counter!=block){
            identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
            winconfirmer2 = counter + winconfirmer2;
        if (wins.includes(winconfirmer2)) {
            console.log("won");
        }
        }
    }else if(tracker==6){
        if(counter!=block){
            identifier.style.backgroundColor = "#372dbd";
            tracker++;
            winconfirmer1 = counter + winconfirmer1;
        if (wins.includes(winconfirmer1)) {
            console.log("won");
        }
    }
    }else if(tracker==7){
        if(counter!=block){
            identifier.style.backgroundColor = "#bd2d92ff";
            tracker++;
            if (wins.includes(winconfirmer2)) {
            console.log("won");
        }
    }
    }else if(tracker==8){
        if(counter!=block){
            identifier.style.backgroundColor = "#372dbd";
            tracker++;
            winconfirmer1 = counter + winconfirmer1;
            if (wins.includes(winconfirmer1)) {
            console.log("won");
        }
    }
    }
}*/

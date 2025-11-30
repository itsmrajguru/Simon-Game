gameSeq=[]
userSeq=[]
let arr=['red','yellow','purple','green'];
let started=0;
let level=0;
document.addEventListener('keypress',function(){
    if(!started){
        started=1;
        levelUp();
    }
})
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 200);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 200);
}

function levelUp(){
    userSeq=[];
    level++;
    let h2=document.querySelector("h2");
    h2.innerText=`Level ${level}`;
    //random Btn
    let randomIndex = Math.floor(Math.random() * arr.length); // Use arr.length
    let randomColor = arr[randomIndex];
    let randomBtn = document.querySelector(`.${randomColor}`);

    gameSeq.push(randomColor); // Add to game sequence
    gameFlash(randomBtn);
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    check(userSeq.length-1);
}
let allbtns=document.querySelectorAll('.btn');
for(btn of allbtns){
    btn.addEventListener('click',btnPress);
}
function check(index){
    
    if(userSeq[index]===gameSeq[index]){
       if(userSeq.length==gameSeq.length){
        setTimeout(levelUp,1000);
        // levelUp();
       }
    }else{
        let h2=document.querySelector("h2");
        h2.innerHTML=`Game over! Your score was ${level} press any key to start`;
        reset();
    }
}
function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;

}
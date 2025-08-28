let userscrore =0;
let comscore=0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector(".msg");

let user = document.querySelector("#user_score")
let comp = document.querySelector("#Com_score")

choices.forEach((choice)=> {
    choice.addEventListener("click" , function() {
           const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});

const playgame = function(userchoice){
    console.log(userchoice);
    const compchoice = gencomputerchoice();
    console.log(compchoice);
    if(userchoice===compchoice){
        draw();
    }
    else{
        let userWin = true;
        if(userchoice==="rock"){
            // userWin = compchoice==="scissors"?true:false;
            if(compchoice==="scissors"){
                userWin=true;
            }
            else{
                userWin=false;
            }
        }
        else if(userchoice==="paper"){
            if(compchoice==="scissors"){
                userWin=false;
            }
            else{
                userWin=true;
            }
        }
        else{
            if(compchoice==="paper"){
                userWin =true;
            }
            else{
                userWin=false;
            }
        }  
        showWinner(userWin ,userchoice,compchoice) ;     
    }
}

 const gencomputerchoice = function(){
    let arr=["rock" ,"paper","scissors"];
    let index = Math.floor(Math.random()*3);
    return arr[index];   
 }

 const draw = function(){   
     msg.innerText ="its draw play again!"
     msg.style.background="blue";
 }
 const showWinner = function(userWin,userchoice,campchoice){
    if(userWin){
        userscrore++;
        console.log("user Win");
        // msg.innerText =`You Won! ${userchoice} beats ${compchoice}` ;
        msg.innerText="You Won! ";
        msg.style.background="green";
        user.innerText=userscrore;
    }
    else{
        comscore++;
        console.log("comp winner");
        // msg.innerText =`Computer Won! You Loose! ${compchoice} beats ${userchoice}`;
        msg.innerText="You Loose" ;
        msg.style.background="red";
        comp.innerText=comscore;
    }
 }
 
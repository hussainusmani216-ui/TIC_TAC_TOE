let square = document.querySelectorAll(".box");
let msg = document.querySelector(".msg");
let message = document.querySelector("#message");


let turn0= true;

let winpattern =[
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];


square.forEach((box)=>{  
    box.addEventListener("click", () => {
        if(turn0){
      box.innerText = "O";
      turn0 = false;
        }else{
            box.innerText = "X";
            turn0 = true;
        }
        // box.disabled = true;
     box.style.pointerEvents = "none";
      checkwinner();

    });
});
const winner = (winner) => {
    message.innerText = `WINNER: ${winner}`; 
    msg.classList.remove("hide");
    // message[0].innerText = "WINNER: " + winner;
    square.forEach((box)=>{
        box.disabled = true;
    });
};
const checkwinner = (()=>{
   for(let pattern of winpattern){
    let pos0 = square[pattern[0]].innerText;
    let pos1 = square[pattern[1]].innerText;
    let pos2 = square[pattern[2]].innerText;
    
if(pos0!="" && pos1!="" && pos2!=""){
   if(pos0==pos1 && pos1==pos2)
    winner(pos0);
};
   }
}


);

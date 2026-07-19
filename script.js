const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["","","","","","","","",""];

let currentPlayer="X";

let gameRunning=true;

const wins=[

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

cells.forEach(cell=>{

cell.addEventListener("click",cellClicked);

});

restartBtn.addEventListener("click",restartGame);

function cellClicked(){

const index=this.dataset.index;

if(board[index]!="" || !gameRunning)
return;

board[index]=currentPlayer;

this.textContent=currentPlayer;

this.classList.add(currentPlayer.toLowerCase());

checkWinner();

}

function checkWinner(){

let won=false;

for(let combo of wins){

const[a,b,c]=combo;

if(board[a]=="" || board[b]=="" || board[c]=="")
continue;

if(board[a]==board[b] && board[b]==board[c]){

won=true;

cells[a].classList.add("win");
cells[b].classList.add("win");
cells[c].classList.add("win");

statusText.innerHTML="🎉 Player "+currentPlayer+" Wins!";

gameRunning=false;

break;

}

}

if(!won && !board.includes("")){

statusText.innerHTML="🤝 It's a Draw!";

gameRunning=false;

return;

}

if(gameRunning){

currentPlayer=currentPlayer==="X"?"O":"X";

statusText.innerHTML="Player "+currentPlayer+" Turn";

}

}

function restartGame(){

board=["","","","","","","","",""];

gameRunning=true;

currentPlayer="X";

statusText.innerHTML="Player X Turn";

cells.forEach(cell=>{

cell.textContent="";

cell.className="cell";

});

}
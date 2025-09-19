//game constants and variables

let inputDirection = {x:0 , y:0};
const foodSound = new Audio('food.mp3');
const gameoverSound = new Audio('gameover.mp3');
const moveSound = new Audio('move.mp3');
const musicSound = new Audio('music.mp3');
let speed = 5;
let score = 0;
let hiScore
let lastPainttime = 0;
let board = document.querySelector('#board');
let snakeArr=[
    {x:13, y:15}
];
let food={x:3, y:5};


//game functions

function main(ctime){
    window.requestAnimationFrame(main);
   // console.log(ctime);

    if((ctime-lastPainttime)/1000 < 1/speed){
        return;
    }

    lastPainttime=ctime;
    gameEngine();

}
function isCollide(snake){

//if you hit into the wall

        if((snake[0].x>=18||snake[0].x<=0)||(snake[0].y>=18 || snake[0].y<=0)){
            return true;
        }
    

//if you bump into yourself
for(let i=1;i<snakeArr.length;i++){
    if(snake[i].x===snake[0].x && snake[i].y===snake[0].y){
        return true;
    }
}


}

function gameEngine(){
  musicSound.play();
    board.innerHTML = "";
    //updating the snake array and food

    if(isCollide(snakeArr)){
        gameoverSound.play();
       musicSound.pause();
       inputDirection={x:0,y:0};
       alert("game is over,press any key to play again");
snakeArr=[{x:13,y:15}];
musicSound.play();
score = 0;

    }

//if you have eaten the food then add element to the snake and regenerate the food

if((snakeArr[0].x===food.x)&&(snakeArr[0].y===food.y)){
    foodSound.play();
    score++;

if(score>scoreval){
    scoreval=score;
    localStorage.setItem("hiscore",JSON.stringify(scoreval))
    hiscoreBox.innerHTML="Hi Score : "+ scoreval;
}

    
   
    snakeArr.unshift({x:snakeArr[0].x+inputDirection.x , y:snakeArr[0].y+inputDirection.y});
    let a=2;
    let b=16;
    food={x:Math.round(a+(b-a)*Math.random()) , y:Math.round(a+(b-a)*Math.random())};
}


//moving the snake
for(let i=snakeArr.length-2 ; i>=0 ; i--){
    snakeArr[i+1]={...snakeArr[i]};
}

snakeArr[0].x += inputDirection.x;
snakeArr[0].y += inputDirection.y;

//creating and displaying snake element and food element

//creating and displaying snke element 
snakeArr.forEach((e , index)=>{
let snakeElement = document.createElement('div');
snakeElement.style.gridRowStart=e.y;
snakeElement.style.gridColumnStart=e.x;

if(index===0){
    snakeElement.classList.add('head');
}
else{
    snakeElement.classList.add('snake');
}
board.appendChild(snakeElement);
});




//creating and displaying food element

let foodElement = document.createElement('div');
foodElement.style.gridRowStart=food.y;
foodElement.style.gridColumnStart=food.x;
foodElement.classList.add('food');
board.appendChild(foodElement);

}








//game logic starts here

let hiscore=localStorage.getItem("hiscore");
if(hiscore===null){
    scoreval=0;
    localStorage.setItem("hiscore",JSON.stringify(scoreval));
}
else{
    scoreval=JSON.parse(hiscore);
    hiscoreBox.innerHTML="Hi Score : "+ scoreval;
}
window.requestAnimationFrame(main);

window.addEventListener('keydown',e=>{
inputDirection = {x:0 , y:1 };
moveSound.play();

switch(e.key){
    case "ArrowUp":
    console.log("ArrowUp")
    inputDirection.x=0;
    inputDirection.y=-1;
    break;

    case "ArrowDown":
        console.log("ArrowDown")
        inputDirection.x=0;
        inputDirection.y=1;
        break;

        case "ArrowRight":
            console.log("ArrowRight")
            inputDirection.x=1;
            inputDirection.y=0;
            break;

            case "ArrowLeft":
                console.log("ArrowLeft")
                inputDirection.x=-1;
                inputDirection.y=0;
                break;

                default :
                break;
}

})
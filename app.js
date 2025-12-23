let board;
let boardWidth=800;
let boardHeigth=150;
let context;
//player setting
let playerWidth=40;
let playerHeigth=64;
let playerX=50;
let playerY=boardHeigth-playerHeigth;
let playerImage;
let player={
    x:playerX,
    y:playerY,
    width:playerWidth,
    heigth:playerHeigth
}
//physics
let velocityY=0;
let gravity=0.15;

let treeImg;
let treeWidth=50;
let treeHeight=60;
let treeX=700;
let treeY=boardHeigth-treeHeight;

//generate tree
let treeArray=[];
let treeSpeed=-1;

//game over
let gameover=false;

//score system
let score=0;

//display
window.onload=function(){
    board=document.getElementById("board");
    board.heigth=boardHeigth;
    board.width=boardWidth;
    context=board.getContext("2d")

    //player
    playerImg=new Image()
    playerImg.src="./image/player_T01.png"
    playerImg.onload=function(){
        context.drawImage(playerImg,player.x,player.y,player.width,player.heigth)
    }
    //tree
    treeImg=new Image()
    treeImg.src="./image/tree_2ttt.png"
    this.requestAnimationFrame(update)
    this.setInterval(createTree,1000)
    this.document.addEventListener("keydown",movePlayer)
   }
     this.requestAnimationFrame(update)
     this.document.addEventListener("keydown",movePlayer)
   //update animation
     function update(){
        requestAnimationFrame(update)
        if(gameover){
           return;
        }
        context.clearRect(0,0,board.width,board.heigth)
        velocityY+=gravity;
        player.y=Math.min(player.y+velocityY,playerY)
        context.drawImage(playerImg,player.x,player.y,player.width,player.heigth)

        for(let i=0;i<treeArray.length;i++){
          let tree=treeArray[i]
          tree.x+=treeSpeed
          context.drawImage(tree.img,tree.x,tree.y,tree.width,tree.heigth)
          if(onCollision(player,tree)){
             gameover=true;
             context.font="normal bold 20px Arial"
             context.textAlign="center"
             context.fillText("Game Over !",boardWidth/2,boardHeigth/2)
          }
        }
        //dispay score
        score++;
            context.font="20px Arial"
             context.textAlign="left"
             context.fillText(score,5,20)
     }
     function movePlayer(e){
        if(gameover){
           return;
        }
        if(e.code=="Space"&& player.y == playerY){
           velocityY=-10;
        }
     }
     function createTree(){
      if(gameover){
        return;
      }
      let tree={
         img:treeImg,
         x:treeX,
         y:treeY,
         width:treeWidth,
         heigth:treeHeight,
      }
      treeArray.push(tree)

      if(treeArray.length>5){
        treeArray.shift()
      }
     }
     function onCollision(obj1,obj2){
       return obj1.x<obj2.x+obj2.width &&
              obj1.x+obj1.width>obj2.x &&
              obj1.y<obj2.y+obj2.heigth &&
              obj1.y+obj1.heigth>obj2.y
     }
     function restartGame(){
      location.reload();
     }

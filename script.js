console.log("hello");
const Board=document.querySelector("section");
const Height=Board.clientHeight;
const Width=Board.offsetWidth;
const px=30;
let n;
let H=Math.floor(Height/px)
let W=Math.floor(Width/px)
 let NofBlock=H*W;
console.log(H);console.log(W);
    let Highscore=document.querySelector(".HS")
Highscore.textContent=localStorage.getItem("highscore")
   if(localStorage.length==0){
    localStorage.setItem("highscore",0)
    
   }
  // localStorage.clear()
function blocks()
{
 n=NofBlock;
 console.log(NofBlock);
     for(let i=NofBlock;i>0;i--)
     {
         let block= document.createElement('div');
 block.classList.add('block');
      Board.appendChild(block);
}}
blocks();
console.log(n);
B=document.querySelectorAll(".block");
let k=0;
let j;
let arr=[];
let i=0;
for(j=0;j<W;j++){

    arr[k]=`${i}-${j}`;
    k++;
    if(j==(W-1)&&i!=H){
        i++;
        j=-1;
    }
}
for(let i=0;i<NofBlock;i++)
{
    B[i].dataset.id=arr[i];
}
let a=H-1;
let b=0;
let snake=[{r:a,c:b}];
let ScorE=()=>{
let score=document.querySelector(".score")
score.textContent=snake.length-1
}
function color(id) {
    
    B.forEach(e => {
        e.classList.remove("now");
    });
    snake.forEach(e=>{
        let partElemrnt=document.querySelector(`[data-id="${e.r}-${e.c}"]`)
if(partElemrnt)
    {
        partElemrnt.classList.add("now")
    }        
    })
   
    const currentBlock = document.querySelector(`[data-id="${snake[0].r}-${snake[0].c}"]`);

    if (currentBlock) {
        if (currentBlock.classList.contains('food')) {
            console.log("Yummy!"); 

            currentBlock.classList.remove('food');
            console.log(snake);
            ScorE()
            food(); 
            return true;
          
        }
    }
    return false;
}
color(`${H-1}-0`);
console.log(H);
function reload(){
        
    let Sc=ScorE;
    console.log("score"+Sc);
    
    if(document.querySelector(".score").textContent>localStorage.getItem("highscore"))
    {
        localStorage.clear()
        localStorage.setItem("highscore",document.querySelector(".score").textContent);
    }
document.querySelector(".GO").classList.remove("none");
   document.querySelector("button").addEventListener("click",()=>{window.location.reload()})
}
function keydown(){
    if(a<H-1)
        {a++;

             
                  snake.unshift({r:a,c:b})
            let ate=color()
       for(i=1;i<snake.length;i++)
           {
            if(snake[i].r==a && snake[i].c==b)
            {
                reload()
            }
           }
     if(!ate)snake.pop()
        }
        else{
            reload();
        }
}
function keyup(){
    if(a>0){
a--;

                snake.unshift({r:a,c:b})
            let ate=color()
           for(i=1;i<snake.length;i++)
           {
            if(snake[i].r==a && snake[i].c==b)
            {
                reload()
            }
           }
     if(!ate)snake.pop()
     }
     else{
            reload();
        }
        
}
function keyR(){
if(b<W-1){b++
                  snake.unshift({r:a,c:b})
            let ate=color()
       for(i=1;i<snake.length;i++)
           {
            if(snake[i].r==a && snake[i].c==b)
            {
                reload()
            }
           }
     if(!ate)snake.pop()
                
}
 else{
            reload();
        }
}function keyL(){
    if(b>0){
b--;
   snake.unshift({r:a,c:b})
            let ate=color()
       for(i=1;i<snake.length;i++)
           {
            if(snake[i].r==a && snake[i].c==b)
            {
                reload()
            }
           }
     if(!ate)snake.pop()
     }
                 else{
            reload();
        }
    
}
let P;
function cI(prev){
clearInterval(prev);
}
window.addEventListener("keydown",(enter)=>{
    if(enter.key=="ArrowRight"){
        keyR()
let R=setInterval(keyR,1000)

cI(P);
P=R;
    }
});
window.addEventListener("keydown",(enter)=>{
    if(enter.key=="ArrowLeft"){
        keyL()
let A=setInterval(keyL,1000)
cI(P);

      P=A;
    }
});
window.addEventListener("keydown",(enter)=>{
    if(enter.key=="ArrowUp"){
        keyup()
let U=setInterval(keyup,1000)
cI(P);

P=U;
    }
});
window.addEventListener("keydown",(enter)=>{
    if(enter.key=="ArrowDown"){
        keydown()
let D=setInterval(keydown,1000)
cI(P);

P=D;
    }
});
    let prev = -1; 

function food() {
    if (prev !== -1) {
        B[prev].classList.remove('food'); 
    }

    let RanDom = Math.floor(Math.random() * NofBlock);
    
    while(B[RanDom].classList.contains('now')){
        console.log("d"+RanDom);
        
        RanDom = Math.floor(Math.random() * NofBlock);
    }

    B[RanDom].classList.add('food');
    
    prev = RanDom;
}
food()


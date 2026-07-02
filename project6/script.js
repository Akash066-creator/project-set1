const randomColor = function(){
    const hex = "0123456789ABCDEF";
    let color = "#";
    for(let i = 0; i < 6; i++){
        color += hex[Math.floor(Math.random()*16)];
    }
    return color;
}
let intervalId;
const startChaneColor = function(){
    const changeColor = function(){
             document.body.style.backgroundColor = randomColor(); 
    }
    if(!intervalId){
        intervalId = setInterval(changeColor,1000);
    }
    
};

const stoptChaneColor = function(){
    clearInterval(intervalId);
    intervalId = null;
}
document.querySelector('#start').addEventListener('click',startChaneColor);
document.querySelector('#stop').addEventListener('click',stoptChaneColor);












// let intervalId;
// let i = 0;
// const color = ["green","blue","red"];
// const body = document.querySelector('body');
// document.querySelector('#start').addEventListener('click',function(e){
//     const changeColor = function () {
//         body.style.backgroundColor = color[i];
//         i = (i + 1) % color.length;
//     }
    
//     intervalId = setInterval(changeColor, 2000);
// });

// document.querySelector('#stop').addEventListener('click',function(e){
//     clearInterval(intervalId);
// })
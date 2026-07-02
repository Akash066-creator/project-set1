const clock = document.getElementById('clock');

// let date = new Date();
// console.log(date.toLocaleDateString());
//1000 milisecond = 1 sec
const show = document.querySelector('#show');
show.addEventListener('click',function(e){
    setInterval(function(){
    let date = new Date();
    clock.innerHTML = `${date.toLocaleTimeString()}`;
    },1000);
});

let randomNumber = parseInt(Math.random()*100+1);

const submit = document.querySelector('#sub');
const userInput = document.querySelector('#guessFeild');

const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');

const loOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');


let prevGuess = [];
let numGuess = 1;

let palyGame = true;

if(palyGame){
    submit.addEventListener('click',function(e){
        e.preventDefault();
        const guess = parseInt(userInput.value);
        // console.log(guess);
        validateGuess(guess);
        
    })
}

function validateGuess(guess){
    //
    if(isNaN(guess)){
        alert("please enter a valid number");
    }
    else if(guess < 1){
        alert("please enter a number more than 1");
    }
    else if(guess > 100){
        alert("please enter a number less than 100");
    }
    else{
        prevGuess.push(guess);
        displayGuess(guess);
        if(numGuess === 11){  
            displayMessage(`game over. Random number was ${randomNumber}`);
            endGame();
        }
        else{
            checkGuess(guess);
        }
    }
}

function displayGuess(guess){
    userInput.value = "";
    guessSlot.innerHTML += `${guess} `;
    numGuess++;
    remaining.innerHTML = `${11-numGuess}`;
}


function displayMessage(message){
    loOrHi.innerHTML = `<p style="background-color:green"><h3>${message}</h3></p>`;
}


function checkGuess(guess){
    if(guess === randomNumber){
        displayMessage("your number is right");
        endGame();
    }
    else if(guess < randomNumber){
        displayMessage("your number is tooo low");
    }
    else
        displayMessage("your number is tooo high");
}

function endGame(){
    userInput.value = '';
    userInput.setAttribute('disabled','');
    p.classList.add('button');
    p.innerHTML = `<h2 id="newGame">Start new Game</h2>`;
    p.style.backgroundColor="#222"
    startOver.appendChild(p);
    palyGame = false;
    newGame();
}
function newGame(){
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function(e){
        randomNumber = parseInt(Math.random()*100+1);
        prevGuess = [];
        numGuess = 1;
        guessSlot.innerHTML = '';
        remaining.innerHTML = `${11 - numGuess}`;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);

        palyGame = true;
    })
}

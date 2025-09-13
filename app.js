let pic = [
  'img/dice1.png',
  'img/dice2.png',
  'img/dice3.png',
  'img/dice4.png',
  'img/dice5.png',
  'img/dice6.png'
];

let button = document.getElementById('btn')
let display = document.getElementsByClassName('lodopic')[0]

button.addEventListener('mouseenter', function(){
    let randomNum = Math.floor(Math.random()*6+1);

    if (randomNum == 1) {
        console.log('1');
        display.src = pic[0];
    }
    else if (randomNum == 2) {
        console.log('2');
        display.src = pic[1];  
    }
    else if (randomNum == 3) {
        console.log('3');
        display.src = pic[2];  
    }
    else if (randomNum == 4) {
        console.log('4');
        display.src = pic[3];  
    }
    else if (randomNum == 5) {
        console.log('5');
        display.src = pic[4];
    }
    else if (randomNum == 6) {
        console.log('6');
        display.src = pic[5];  
    }
})
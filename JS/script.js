

let onBtn = document.querySelector('.onBtn');
let offBtn = document.querySelector('.offBtn');

let bulb = document.querySelector('.bulb');

function turnOnBulb(){
    bulb.src = "./assets/bulbOn.png"
}
function turnOffBulb(){
    bulb.src = "./assets/bulbOff.png"
}

onBtn.addEventListener("click",turnOnBulb)
offBtn.addEventListener("click",turnOffBulb)
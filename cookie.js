let score = 0;
let power = 5;
let Skill1 = 100;
let Skill2 = 50;
const Ahit = document.getElementById("autoHit");

// function startAutoCookie() {
//   setInterval(function () {
//     score += autoPower;
//     scoreDisplay.textContent = score;
//   }, 10000);
// }

// function click (earn) {
//     const perSec = document.getElementsByClassName("earn");

// }
function hit() {
  if (score >= Skill1) {
    upGrade();
  } else {
    hitCount();
  }
}

function hitCount() {
  score += power;
  //   score++;
  // document.querySelector("#score").textContent = score;
  updateDisplay();
}

function updateDisplay() {
  document.querySelector("#score").textContent = score;
}

function upGrade() {
  power += 10;

  updateDisplay();
}

function autoHit() {
  if (score >= Skill1) {
    score -= Skill1;
    score += power;
  }else {
    score = 0;
  }
  updateDisplay();
}

function plus() {
  autoscoreRate += 1;
}

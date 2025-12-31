let maxHP = 100;
let currentHP = 100;

const hpFill = document.getElementById("hpFill");
const hpText = document.getElementById("hpText");

function updateUI() {
  const percent = (currentHP / maxHP) * 100;
  hpFill.style.width = percent + "%";
  hpText.textContent = `${currentHP} / ${maxHP}`;
}

function changeHP(value) {
  currentHP += value;

  if (currentHP < 0) currentHP = 0;
  if (currentHP > maxHP) currentHP = maxHP;

  updateUI();
}

updateUI();

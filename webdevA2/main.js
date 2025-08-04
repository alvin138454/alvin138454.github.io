document.addEventListener("DOMContentLoaded", function () {
  function showSectionsByIds(sectionIds) {
    const infoBox = document.getElementById("infoBox");
    const gameSection = document.getElementById("game");

    // hide game section
    gameSection.style.display = "none";

    // clear and hide infoBox
    infoBox.innerHTML = "";
    infoBox.classList.remove("show");
    infoBox.style.display = "none";

    // clone sections into infoBox
    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (section) {
        const clone = section.cloneNode(true);
        clone.style.display = "block";
        infoBox.appendChild(clone);
      }
    });

    // animate infoBox in
    void infoBox.offsetHeight;
    infoBox.style.display = "block";
    requestAnimationFrame(function () {
      infoBox.classList.add("show");
    });

    // reattach husk/flesh events in cloned content
    const huskBtn = infoBox.querySelector("#btn-husk");
    const fleshBtn = infoBox.querySelector("#btn-flesh");
    const descriptionBox = infoBox.querySelector("#description-box");

    if (huskBtn && descriptionBox) {
      huskBtn.addEventListener("click", function () {
        descriptionBox.textContent = "The coconut husk is the fibrous outer layer of a coconut, which is the part between the hard inner shell and the outer skin. Traditionally considered a waste product, it is now widely used in a variety of applications due to its unique properties such as its fibers being used to make products like doormats, brushes and more.";
        descriptionBox.style.display = "block";
      });
    }

    if (fleshBtn && descriptionBox) {
      fleshBtn.addEventListener("click", function () {
        descriptionBox.textContent = "The coconut flesh is also the cellular endosperm of the coconut, where the coconut water matures and its cells start to deposit themselves along the inner walls of the coconut, thus forming the edible coconut flesh inside. Coconut flesh also contains essential minerals such as potassium and iron.";
        descriptionBox.style.display = "block";
      });
    }
  }

  // button Listeners
  document.getElementById("intro").addEventListener("click", function () {
    showSectionsByIds(["coconutsIntro"]);
  });

  document.getElementById("discovery").addEventListener("click", function () {
    showSectionsByIds(["coconutsDiscovery"]);
  });

  document.getElementById("food").addEventListener("click", function () {
    showSectionsByIds(["coconutWater", "nasilemak", "laksa", "jelly"]);
  });

  // slide-down game section like infoBox
  document.getElementById("buttonGame").addEventListener("click", function () {
    const infoBox = document.getElementById("infoBox");
    const gameSection = document.getElementById("game");

    // hide info box
    infoBox.innerHTML = "";
    infoBox.classList.remove("show");
    infoBox.style.display = "none";

    // reset and animate game section
    gameSection.classList.remove("show");
    gameSection.style.display = "none";
    void gameSection.offsetHeight; // force reflow
    gameSection.style.display = "block";
    requestAnimationFrame(function () {
      gameSection.classList.add("show");
    });
  });

  // game
  const basket = document.getElementById('basket');
  const coconut = document.getElementById('coconut');
  const game = document.getElementById('coconutCatcher');
  const scoreDisplay = document.getElementById('score');
  const startBtn = document.getElementById('startBtn');

  let score = 0;
  let coconutY = 0;
  let coconutX = Math.random() * (600 - 30); // randomise positions of where coconut drops from
  let fallSpeed = 2;
  let speedLevel = 1;

  // audio that plays everytime a coconut is caught in the basket
  const catchSound = new Audio('audio/applepay.mp3');

  function startGame() {
    startBtn.style.display = 'none';
    game.addEventListener('mousemove', moveBasket);
    game.addEventListener('touchmove', moveBasketTouch);
    dropCoconut();
  }

  startBtn.addEventListener('click', startGame);

  // mouse arrow controls the basket
  function moveBasket(e) {
    const gameRect = game.getBoundingClientRect();
    let mouseX = e.clientX - gameRect.left;
    mouseX = Math.max(0, Math.min(mouseX, 600 - 80));
    basket.style.left = mouseX + 'px';
  }

  // mobile user touches and holds to move the basket
  function moveBasketTouch(e) {
    const gameRect = game.getBoundingClientRect();
    let touchX = e.touches[0].clientX - gameRect.left;
    touchX = Math.max(0, Math.min(touchX, 600 - 80));
    basket.style.left = touchX + 'px';
  }

  function dropCoconut() {
    coconutY += fallSpeed;
    coconut.style.top = coconutY + 'px';
    coconut.style.left = coconutX + 'px';

    const basketX = parseFloat(basket.style.left);

    if (
      coconutY >= 360 &&
      coconutX + 30 > basketX &&
      coconutX < basketX + 80
    ) {
      score++;
      scoreDisplay.textContent = 'Score: ' + score;

      catchSound.currentTime = 0;
      catchSound.play();

      resetCoconut();

      // every time 10 coconuts have been caught, the speed increases
      if (score >= speedLevel * 10) {
        fallSpeed += 0.5;
        speedLevel++;
      }
    }

    // if coconut falls after the height of the basket, it resets back to the top
    if (coconutY > 400) {
      resetCoconut();
    }

    requestAnimationFrame(dropCoconut);
  }

  function resetCoconut() {
    coconutY = 0;
    coconutX = Math.random() * (600 - 30);
  }
});
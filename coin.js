const coin = document.querySelector(".coin");
const coinFace = document.getElementById("coin-face");
const flipButton = document.getElementById("flip-btn");
const result = document.getElementById("result")

function flipCoin ()  {

    ///randomly checks for heads or tails.
    isHeads = Math.random() < 0.5;

    ////add rotation animation
    coin.style.transform = "rotateY(1800deg)";

    ///face swap with set timeout
    setTimeout(() => {
        coinFace.src = isHeads ? "heads.svg" : "tails.svg"; 
        result.textContent = isHeads ? "Heads!" : "Tails!";
    }, 500);

    /////Reset rotation after animation
    setTimeout(() => {
        coin.style.transform = "rotateY(0deg)";
    }, 1000);


}

    flipButton.addEventListener("click", flipCoin);
    coin.addEventListener("click", flipCoin);

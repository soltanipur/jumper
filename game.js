let player;
let obstacle;
let heart;

let gameRunning = false;

let playerY = 0;
let velocity = 0;

let obstacleX = 0;
let heartX = 0;

let score = 0;

const gravity = 0.8;
const jumpPower = -11;

let jumpCount = 0;
const maxJumps = 3;

let gameSpeed = 6;
let obstacleSpeed = 6;

function startGame() {

    document
        .getElementById("startScreen")
        .classList.add("hidden");

    document
        .getElementById("gameScreen")
        .classList.remove("hidden");


    player =
        document.getElementById("player");

    obstacle =
        document.getElementById("obstacle");

    heart =
        document.getElementById("heart");


    score = 0;

    playerY = 0;
    velocity = 0;

    obstacleX =
        document.getElementById("gameArea")
        .clientWidth;

    heartX =
        document.getElementById("gameArea")
        .clientWidth * 0.7;

    gameSpeed = 6;
    obstacleSpeed = randomObstacleSpeed();

    gameRunning = true;

    document
        .getElementById("score")
        .innerText = score;


    requestAnimationFrame(gameLoop);
}

function jump() {

    if (!gameRunning)
        return;

    // هنوز در هوا هستیم؟
    if (jumpCount < maxJumps) {

        velocity = jumpPower;

        jumpCount++;
    }
}


document.addEventListener(
    "touchstart",
    function(event) {

        if (!gameRunning)
            return;

        event.preventDefault();

        jump();

    },
    { passive: false }
);


document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.code === "Space" ||
            event.code === "ArrowUp"
        ) {

            event.preventDefault();

            jump();
        }

    }
);

function randomObstacleSpeed() {

    // سرعت بین 4 تا 9
    return 4 + Math.random() * 5;
}
function gameLoop() {

    if (!gameRunning)
        return;


    /* پرش */

    velocity += gravity;

    playerY += velocity;


    if (playerY > 0) {

        playerY = 0;

        velocity = 0;

        // وقتی کامل برگشت زمین،
        // پرش‌ها دوباره آزاد میشن
        jumpCount = 0;
    }

    player.style.transform =
        `translateY(${playerY}px)`;


    /* حرکت بمب */

    obstacleX -= obstacleSpeed;

    if (obstacleX < -60) {

        obstacleX =
            document
            .getElementById("gameArea")
            .clientWidth;

        score++;

        document
            .getElementById("score")
            .innerText = score;

        // سرعت جدید برای بمب بعدی
        obstacleSpeed = randomObstacleSpeed();
    }


    obstacle.style.left =
        obstacleX + "px";


    /* حرکت قلب */

    heartX -= gameSpeed * 0.7;


    if (heartX < -50) {

        heartX =
            document
            .getElementById("gameArea")
            .clientWidth +
            Math.random() * 300;

        heart.style.bottom =
            (25 + Math.random() * 40) + "%";
    }


    heart.style.left =
        heartX + "px";


    checkCollision();


    requestAnimationFrame(gameLoop);
}


function checkCollision() {

    const playerRect =
        player.getBoundingClientRect();


    const obstacleRect =
        obstacle.getBoundingClientRect();

    const hitbox = {
        left: obstacleRect.left + 7,
        right: obstacleRect.right - 7,
        top: obstacleRect.top + 7,
        bottom: obstacleRect.bottom - 7
    };


    if (
        playerRect.left <
        hitbox.right &&

        playerRect.right >
        hitbox.left &&

        playerRect.top <
        hitbox.bottom &&

        playerRect.bottom >
        hitbox.top
    ) {

        endGame();

        return;
    }


    const heartRect =
        heart.getBoundingClientRect();


    if (
        playerRect.left <
        heartRect.right &&

        playerRect.right >
        heartRect.left &&

        playerRect.top <
        heartRect.bottom &&

        playerRect.bottom >
        heartRect.top
    ) {

        score += 5;

        document
            .getElementById("score")
            .innerText = score;


        heartX =
            document
            .getElementById("gameArea")
            .clientWidth +
            200;
    }
}


function endGame() {

    gameRunning = false;

    document
        .getElementById("finalScore")
        .innerText = score;

    document
        .getElementById("gameScreen")
        .classList.add("hidden");

    document
        .getElementById("endScreen")
        .classList.remove("hidden");
}
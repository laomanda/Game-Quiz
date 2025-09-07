// Audio Control Functions
function initAudio() {
    const mainSound = document.getElementById('mainSound');
    const gameplaySound = document.getElementById('gameplaySound');
    const correctSound = document.getElementById('correctSound');
    const wrongSound = document.getElementById('wrongSound');
    
    mainSound.volume = 0.3;
    gameplaySound.volume = 0.2;
    correctSound.volume = 0.5;
    wrongSound.volume = 0.5;
    
    // Play main sound when page loads
    mainSound.play().catch(error => console.log("Audio autoplay failed:", error));
}

function playCorrectSound() {
    const sound = document.getElementById('correctSound');
    sound.currentTime = 0;
    sound.play().catch(error => console.log("Audio play failed:", error));
}

function playWrongSound() {
    const sound = document.getElementById('wrongSound');
    sound.currentTime = 0;
    sound.play().catch(error => console.log("Audio play failed:", error));
}

function switchToGameplayMusic() {
    const mainSound = document.getElementById('mainSound');
    const gameplaySound = document.getElementById('gameplaySound');
    
    mainSound.pause();
    mainSound.currentTime = 0;
    gameplaySound.play().catch(error => console.log("Audio play failed:", error));
}

function switchToMainMusic() {
    const mainSound = document.getElementById('mainSound');
    const gameplaySound = document.getElementById('gameplaySound');
    
    gameplaySound.pause();
    gameplaySound.currentTime = 0;
    mainSound.play().catch(error => console.log("Audio play failed:", error));
}


let timerInterval;

let isRunnig = false;

const timerBox = document.getElementById('timerBox');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');


const startTimer = (duration) => {

 let timer = duration;
    timerInterval = setInterval(() => {
      const minutes = parseInt(timer / 60, 10);
      const seconds = parseInt(timer % 60, 10);

    const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
    const displaySeconds = seconds < 10 ? '0' + seconds : seconds;

      timerBox.innerText = displayMinutes + ':' + displaySeconds;

      if (--timer < 0) {
        clearInterval(timerInterval);
        timerBox.textContent = "Breathe Out";

        setTimeout(() => {
            timerBox.textContent = "Breathe In Again";
        },5000);
      }
    }, 1000);
    
}


startBtn.addEventListener('click', () => {
    if (!isRunnig) {
        const timeleft = 70;
        startTimer(timeleft);
        isRunnig = true;
    }

});


const forStopBreathe = () => {
    clearInterval(timerInterval);
    timerBox.textContent = 'Breathing time is up. Click to take another breath';
    isRunnig = false;

     setTimeout(() => {
        timerBox.textContent = "Breath In Again";
    }, 5000);
}


stopBtn.addEventListener('click', () => {
    forStopBreathe();
    isRunnig = false;
});
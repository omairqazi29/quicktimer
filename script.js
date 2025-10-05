class Timer {
    constructor() {
        this.totalSeconds = 300; // Default 5 minutes
        this.remainingSeconds = this.totalSeconds;
        this.isRunning = false;
        this.intervalId = null;

        this.timerDisplay = document.getElementById('timerDisplay');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.minutesInput = document.getElementById('minutes');
        this.secondsInput = document.getElementById('seconds');
        this.setCustomBtn = document.getElementById('setCustomBtn');
        this.alarmSound = document.getElementById('alarmSound');

        this.init();
    }

    init() {
        this.updateDisplay();
        this.attachEventListeners();
        this.requestNotificationPermission();
    }

    attachEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.pauseBtn.addEventListener('click', () => this.pause());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.setCustomBtn.addEventListener('click', () => this.setCustomTime());

        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const minutes = parseInt(e.target.dataset.minutes);
                this.setTime(minutes * 60);
            });
        });
    }

    requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    setTime(seconds) {
        if (!this.isRunning) {
            this.totalSeconds = seconds;
            this.remainingSeconds = seconds;
            this.updateDisplay();
        }
    }

    setCustomTime() {
        const minutes = parseInt(this.minutesInput.value) || 0;
        const seconds = parseInt(this.secondsInput.value) || 0;
        this.setTime(minutes * 60 + seconds);
    }

    start() {
        if (!this.isRunning && this.remainingSeconds > 0) {
            this.isRunning = true;
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            this.timerDisplay.classList.add('running');
            this.timerDisplay.classList.remove('finished');

            this.intervalId = setInterval(() => {
                this.remainingSeconds--;
                this.updateDisplay();

                if (this.remainingSeconds <= 0) {
                    this.finish();
                }
            }, 1000);
        }
    }

    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            this.startBtn.disabled = false;
            this.pauseBtn.disabled = true;
            this.timerDisplay.classList.remove('running');
            clearInterval(this.intervalId);
        }
    }

    reset() {
        this.pause();
        this.remainingSeconds = this.totalSeconds;
        this.updateDisplay();
        this.timerDisplay.classList.remove('finished');
    }

    finish() {
        this.pause();
        this.timerDisplay.classList.add('finished');
        this.playAlarm();
        this.showNotification();
    }

    playAlarm() {
        this.alarmSound.play().catch(err => console.log('Audio playback failed:', err));
    }

    showNotification() {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('QuickTimer', {
                body: 'Time is up!',
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="%236366f1"/><text x="50" y="70" font-size="60" text-anchor="middle" fill="white">⏰</text></svg>'
            });
        }
    }

    updateDisplay() {
        const minutes = Math.floor(this.remainingSeconds / 60);
        const seconds = this.remainingSeconds % 60;
        this.timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
}

// Initialize timer when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Timer();
});

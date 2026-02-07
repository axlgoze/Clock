class Clock {
    constructor() {
        this.timerId = null;
        this.start();
    }
    
    formatTime(unit){
        return unit < 10 ? '0' + unit : unit;
    }
    
    getCurrentTime(){
        const dateTime = new Date();
        return {
            hours: this.formatTime(dateTime.getHours()),
            minutes: this.formatTime(dateTime.getMinutes()),
            seconds: this.formatTime(dateTime.getSeconds())
        }
    }
    
    updateClock({hours, minutes, seconds}){
        if(document.getElementById('hours') && document.getElementById('minutes') && document.getElementById('seconds')){
            document.getElementById('hours').innerHTML = hours
            document.getElementById('minutes').innerHTML = minutes;
            document.getElementById('seconds').innerHTML = seconds;
        }else{
            this.stop();
            throw new Error("Error Rendering elements");
        }
    }
    
    start() {
        this.timer = setInterval(() => this.updateClock(this.getCurrentTime()), 1000);
    }

    stop(){
        clearInterval(this.timerId);
        console.log("clock stopped!");
    }
}

new Clock();
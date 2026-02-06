

function formatTime(unit){
    return unit < 10 ? '0' + unit : unit;
}

function displayTime() {
    const dateTime = new Date();
    let hrs = formatTime(dateTime.getHours());
    let mins = formatTime(dateTime.getMinutes());
    let secs = formatTime(dateTime.getSeconds());

    document.getElementById('hours').innerHTML = hrs;
    document.getElementById('minutes').innerHTML = mins;
    document.getElementById('seconds').innerHTML = secs;
}

setInterval(displayTime, 1000);
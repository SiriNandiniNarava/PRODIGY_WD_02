// Step 1: Get all the HTML elements we need
var minutesDisplay = document.getElementById('minutes');
var secondsDisplay = document.getElementById('seconds');
var millisecondsDisplay = document.getElementById('milliseconds');

var startButton = document.getElementById('startBtn');
var pauseButton = document.getElementById('pauseBtn');
var lapButton = document.getElementById('lapBtn');
var resetButton = document.getElementById('resetBtn');
var lapsContainer = document.getElementById('lapsList');

// Step 2: Create variables to store the time
var minutes = 0;
var seconds = 0;
var milliseconds = 0;
var timer; // This will hold our interval
var lapNumber = 0;

// Function to update the numbers on the screen
function updateScreen() {
    var m = minutes;
    var s = seconds;
    var ms = milliseconds;

    // Add a zero in front if the number is less than 10
    if (m < 10) {
        m = "0" + m;
    }
    if (s < 10) {
        s = "0" + s;
    }
    if (ms < 10) {
        ms = "0" + ms;
    }

    // Put the text into the HTML
    minutesDisplay.innerHTML = m;
    secondsDisplay.innerHTML = s;
    millisecondsDisplay.innerHTML = "." + ms;
}

// Function to start the stopwatch
function start() {
    // Run this code every 10 milliseconds
    timer = setInterval(function() {
        milliseconds = milliseconds + 1;

        // If milliseconds reaches 100, reset it and add 1 to seconds
        if (milliseconds == 100) {
            milliseconds = 0;
            seconds = seconds + 1;
        }

        // If seconds reaches 60, reset it and add 1 to minutes
        if (seconds == 60) {
            seconds = 0;
            minutes = minutes + 1;
        }

        updateScreen();
    }, 10);

    // Hide Start button and show Pause button
    startButton.style.display = "none";
    pauseButton.style.display = "flex";
    lapButton.disabled = false;
}

// Function to pause the stopwatch
function pause() {
    clearInterval(timer); // Stop the interval
    
    // Show Start button and hide Pause button
    startButton.style.display = "flex";
    pauseButton.style.display = "none";
}

// Function to reset everything
function reset() {
    clearInterval(timer);
    minutes = 0;
    seconds = 0;
    milliseconds = 0;
    lapNumber = 0;
    
    updateScreen();

    // Clear the laps list
    lapsContainer.innerHTML = "";
    
    // Reset buttons
    startButton.style.display = "flex";
    pauseButton.style.display = "none";
    lapButton.disabled = true;
}

// Function to record a lap
function recordLap() {
    lapNumber = lapNumber + 1;

    var m = minutes;
    var s = seconds;
    var ms = milliseconds;

    if (m < 10) m = "0" + m;
    if (s < 10) s = "0" + s;
    if (ms < 10) ms = "0" + ms;

    var timeString = m + ":" + s + "." + ms;

    // Create a new div for the lap
    var lapItem = document.createElement('div');
    lapItem.className = "lap-item";
    
    // Add the text inside the div
    lapItem.innerHTML = '<span class="lap-number">LAP ' + lapNumber + '</span>' +
                        '<span class="lap-time">' + timeString + '</span>';

    // Put the new lap at the top of the list
    lapsContainer.insertBefore(lapItem, lapsContainer.firstChild);
}

// Attach the functions to the buttons
startButton.onclick = start;
pauseButton.onclick = pause;
resetButton.onclick = reset;
lapButton.onclick = recordLap;

// Initialize the screen at 00:00.00
updateScreen();

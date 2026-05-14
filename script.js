let counter = 0;

// Get DOM elements
const counterDisplay = document.getElementById('counter');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');

// Update the display
function updateDisplay() {
    counterDisplay.textContent = counter;
}

// Increase counter
increaseBtn.addEventListener('click', function () {
    counter++;
    updateDisplay();
});

// Decrease counter
decreaseBtn.addEventListener('click', function () {
    counter--;
    updateDisplay();
});

// Reset counter
resetBtn.addEventListener('click', function () {
    counter = 0;
    updateDisplay();
});

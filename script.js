// Task 1: Verification Log
console.log("Status Manager Started");

// Global variable setup (required for Task 10 using setInterval/clearInterval)
let intervalId = null;

// Use const to target required elements for easier access later in the script
// We use querySelector or getElementById to retrieve specific DOM nodes [3].
const mainTitle = document.querySelector("#main-title");
const toggleButton = document.getElementById("toggle-button");
const statusOutput = document.querySelector("#status-output");
const timerButton = document.getElementById("timer-button");
const controlPanel = document.getElementById("control-panel");
const itemList = document.getElementById("item-list");

/* ======================================= */
// --- Task 3: Selecting and Changing Inner HTML ---
// Write the code here to select the mainTitle and update its innerHTML:
// Example: mainTitle.innerHTML = "New Title";
mainTitle.innerHTML = "DOM Project: Ready!";

/* ======================================= */
// --- Task 4: Attribute Modification ---
// Write the code here to use setAttribute() on the toggleButton element
// to add the required 'data-action' attribute.

toggleButton.setAttribute("data-action", "status-toggle");

/* ======================================= */
// --- Tasks 5, 6, 7 & 8: Toggle Functionality ---
// Define the functions (e.g., toggleStatus, createTimestamp) and event listeners
// here to handle the click event on the toggleButton [6, 7].

//------------------ Task 5/6/7 ------------------// 
function toggleStatus(e) {

    // Task 6: Inside your `toggleStatus` function, call **`e.preventDefault()`** on the event object.
    e.preventDefault()

    // Inside the function, select the `div` with ID `status-output`.
    const statusDiv = document.getElementById("status-output");

    // Use **`classList.toggle()`** to add or remove the class `.hidden`.
    statusDiv.classList.toggle("hidden");

    // Task 7: Update `toggleStatus` to check if the status `div` is visible (i.e., does _not_ have the `.hidden` class).
    if (statusDiv.classList.contains("hidden")) {
        // If hidden: Reset the background color to an empty string `""`.
        mainTitle.style.backgroundColor = "";
    } else {
        // If visible: Set the `main-title` element's **`style.backgroundColor`** to `"yellow"`.
        mainTitle.style.backgroundColor = "yellow";

        // Task 8: Call this createTimestamp() inside `toggleStatus` whenever the status becomes visible.
        createTimestamp();
    }
}

// Add an **event listener** to the `toggle-button` that runs `toggleStatus` on a **`click`** event.
toggleButton.addEventListener("click", toggleStatus);

//------------------ Task 8 ------------------// 

// Create a helper function `createTimestamp()`. Call this function inside `toggleStatus` whenever the status becomes visible.
function createTimestamp() {
    // Use **`document.createElement("span")`** to create a new span.
    const newSpan = document.createElement("span");

    // Set its inner HTML to the current time (e.g., `new Date().toLocaleTimeString()`).
    newSpan.innerHTML = new Date().toLocaleTimeString();

    // Use **`appendChild()`** to add the span _inside_ the `status-output` div.
    statusOutput.appendChild(newSpan);
}

/* ======================================= */
// --- Task 9: Looping and Applying Changes ---
// Define and call the highlightListItems() function here so it runs on load.
// You will need to use document.querySelectorAll('li') and a loop structure
// (like a 'for' loop or 'forEach') to iterate over all list items [3-5].

function highlightListItems() {
    // Use **`document.querySelectorAll('li')`** to select all list items in the `item-list`.
    const listItems = document.querySelectorAll('li');

    // Use a **`for` loop** or `forEach` to iterate through the list.
    for (let i = 0; i < listItems.length; i++) {
         // Set the inline style `color` of each item to `"blue"`.
        listItems[i].style.color = "blue";
    }
}

// highlightListItems() runs once on page load
highlightListItems();

/* ======================================= */
// --- Task 10: Timed Animation ---
// Define the startFlashing() and stopFlashing() functions using
// setInterval() and clearInterval() [8, 9], and bind them to the
// timerButton using addEventListener for 'click' and 'dblclick' [10].

/* Create a function `startFlashing()` that uses **`setInterval`** 
to toggle the `.hidden` class on the `control-panel` every **500ms**. 
Store the ID returned by `setInterval` in a global variable.
*/ 
function startFlashing() {
    /* Needed to add this fix as before when double clicking, the button would
    flash at a faster speed instead of stopping.
    */
    if (intervalId !== null) { // Button is flashing
        return;
    }
    intervalId = setInterval(function() {
        controlPanel.classList.toggle("hidden");
    }, 500);
}

/* Create a function `stopFlashing()` 
that uses **`clearInterval()`** to stop the animation.
*/
function stopFlashing() {
    clearInterval(intervalId);
    intervalId = null; // Reset/stop the flashing
}

// Bind `startFlashing` to the `timer-button` **click** event.
timerButton.addEventListener("click", startFlashing);

// Bind `stopFlashing` to the `timer-button` **dblclick** (double click) event.
timerButton.addEventListener("dblclick", stopFlashing);



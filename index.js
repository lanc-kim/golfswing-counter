let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0
let roundEl = document.getElementById("round-el")
let total = 0

function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    total += count
    roundEl.textContent = "Round total: " + total
    countEl.textContent = 0
    count = 0
}

function clearAll() {
    saveEl.textContent = "Previous holes: "
    roundEl.textContent = "Round total: "
    count = 0
    total = 0
    countEl.textContent = 0
}

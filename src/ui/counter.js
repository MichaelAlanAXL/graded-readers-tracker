let counterElement = null;

export function createCounter(count) {
    counterElement = document.createElement("div");
    counterElement.id = "grt-counter";
    counterElement.innerText = `Books read: ${count}`;
    document.body.appendChild(counterElement);
}

export function updateCounter(count) {
    if (counterElement) {
        counterElement.innerText = `Books read: ${count}`;
    }
}
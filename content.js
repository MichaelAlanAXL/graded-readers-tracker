// Create and display counter
let counterElement = null;

function createCounter(count) {
    counterElement = document.createElement("div");
    counterElement.id = "grt-counter";
    counterElement.innerText = `Books read: ${Object.keys(readBooks).length}`;
    document.body.appendChild(counterElement);
}

// Load saved books
function getReadBooks() {
    return JSON.parse(localStorage.getItem('readBooks')) || {};
}

function saveReadBooks(data) {
    localStorage.setItem("readBooks", JSON.stringify(data));
}

const readBooks = getReadBooks();

// Find all books on the page
document.querySelectorAll(".book-container").forEach(book => {
    const link = book.querySelector("a");
    if (!link) return;

    const bookId = link.getAttribute("href");

    // Create button
    const button = document.createElement("button");
    button.innerText = "Mark as read";
    button.style.marginTop = "5px";
    button.style.fontSize = "12px";

    button.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();

        readBooks[bookId] = {
            readAt: new Date().toISOString(),
            difficulty: "easy",
            reviewAfterDays: 365
        };

        saveReadBooks(readBooks);
        addReadBadge(book, bookId);
        button.remove();
        updateCounter();
    };

    // If already read
    if (readBooks[bookId]) {
        addReadBadge(book, bookId);
    } else {
        book.appendChild(button);
    }
});

// Add READ badge
function addReadBadge(book, bookId) {
    if (book.querySelector(".read-badge")) return;

    const badge = document.createElement("div");
    badge.className = "read-badge";
    badge.innerText = "READ";

    badge.onclick = (e) => {
        e.stopPropagation();
        delete readBooks[bookId];
        saveReadBooks(readBooks);
        badge.remove();
        updateCounter();
        // location.reload();
    };

    book.appendChild(badge);
}

// Update counter
function updateCounter() {
    counterElement.innerText = `Books read: ${Object.keys(readBooks).length}`;
}

// Display counter
createCounter();
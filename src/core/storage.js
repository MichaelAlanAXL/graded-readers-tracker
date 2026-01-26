export function getReadBooks() {
    return JSON.parse(localStorage.getItem("readBooks")) || {};
}

export function saveReadBooks(data) {
    localStorage.setItem("readBooks", JSON.stringify(data));
}
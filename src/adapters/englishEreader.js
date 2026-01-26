export const englishEreaderAdapter = {
    match() {
        return location.hostname.includes("english-e-reader.net");
    },

    getBooks() {
        return document.querySelectorAll(".book-container");
    },

    getBooksId(book) {
        const link = book.querySelector("a");
        return link ? link.getAttribute("href") : null;
    },

    injectElement(book, element) {
        book.appendChild(element);
    }
};
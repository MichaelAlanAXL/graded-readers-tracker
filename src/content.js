console.log("Graded Readers Tracker loaded");

/* =====================
   STORAGE
===================== */
const Storage = {
  get() {
    return JSON.parse(localStorage.getItem("readBooks")) || {};
  },
  save(data) {
    localStorage.setItem("readBooks", JSON.stringify(data));
  }
};

/* =====================
   ADAPTERS
===================== */
const EnglishEReaderAdapter = {
  match() {
    return location.hostname.includes("english-e-reader.net");
  },
  getBooks() {
    return document.querySelectorAll(".book-container");
  },
  getBookId(book) {
    return book.querySelector("a")?.getAttribute("href");
  },
  inject(book, el) {
    book.appendChild(el);
  }
};

/* =====================
   UI
===================== */
const UI = (() => {
  let counterEl = null;

  function createCounter(count) {
    counterEl = document.createElement("div");
    counterEl.id = "grt-counter";
    counterEl.innerText = `Books read: ${count}`;
    document.body.appendChild(counterEl);
  }

  function updateCounter(count) {
    if (counterEl) {
      counterEl.innerText = `Books read: ${count}`;
    }
  }

  function createBadge(onRemove) {
    const badge = document.createElement("div");
    badge.className = "read-badge";
    badge.innerText = "READ";
    badge.onclick = (e) => {
      e.stopPropagation();
      onRemove();
      badge.remove();
    };
    return badge;
  }

  return { createCounter, updateCounter, createBadge };
})();

/* =====================
   MAIN
===================== */
(() => {
  const adapter = EnglishEReaderAdapter;
  if (!adapter.match()) return;

  const readBooks = Storage.get();
  UI.createCounter(Object.keys(readBooks).length);

  adapter.getBooks().forEach(book => {
    const bookId = adapter.getBookId(book);
    if (!bookId) return;

    if (readBooks[bookId]) {
      const badge = UI.createBadge(() => {
        delete readBooks[bookId];
        Storage.save(readBooks);
        UI.updateCounter(Object.keys(readBooks).length);
      });
      adapter.inject(book, badge);
      return;
    }

    const btn = document.createElement("button");
    btn.innerText = "Mark as read";
    btn.style.marginTop = "5px";
    btn.style.fontSize = "12px";

    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      readBooks[bookId] = { readAt: new Date().toISOString() };
      Storage.save(readBooks);
      UI.updateCounter(Object.keys(readBooks).length);

      const badge = UI.createBadge(() => {
        delete readBooks[bookId];
        Storage.save(readBooks);
        UI.updateCounter(Object.keys(readBooks).length);
      });

      adapter.inject(book, badge);
      btn.remove();
    };

    adapter.inject(book, btn);
  });
})();

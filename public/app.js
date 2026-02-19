async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();
  renderBooks(books);
}

function renderBooks(books) {
  const bookList = document.getElementById("book-list");

  bookList.innerHTML = books
    .map(book => `
      <div class="book-item">
        <span>${book.bookNo}. ${book.bookName}</span>
        <button class="delete-btn" onclick="deleteBook(${book.bookNo})">
          Delete
        </button>
      </div>
    `)
    .join("");
}

async function deleteBook(bookNo) {
  if (!confirm("Delete this book?")) return;

  await fetch(`/books/delete/${bookNo}`, {
    method: "POST"
  });

  loadBooks();
}

async function searchBook() {
  const keyword = document.getElementById("search-input").value;

  const res = await fetch(`/books/search?q=${encodeURIComponent(keyword)}`);
  const books = await res.json();

  renderBooks(books);
}

window.addEventListener("DOMContentLoaded", loadBooks);

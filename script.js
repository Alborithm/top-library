const myLibrary = [];

const newBook = document.querySelector("#new-book-button");
const dialog = document.querySelector("#new-book-dialog");

newBook.addEventListener('click', () => dialog.showModal());

function Book(title, author, pages, read) {
  this.title = title,
  this.author = author,
  this.pages = pages,
  this.read = read
  this.id = crypto.randomUUID();
}

function addBookToLibrary(book) {
  myLibrary.push(book)
}

addBookToLibrary( new Book('The Hobbit', 'J.R.R Tolkien', 259, false));
addBookToLibrary( new Book('Narnia', 'C.S. Lewis', 89, true));

const booksContainer = document.querySelector(".books-container");

myLibrary.forEach(book => {
  const divChild = document.createElement("div")
  const titleElement = document.createElement("h2");
  const authorElement = document.createElement("h3");
  const pagesElement = document.createElement("p");
  const isReadElement = document.createElement("p");

  booksContainer.appendChild(divChild);
  divChild.appendChild(titleElement);
  divChild.appendChild(authorElement);
  divChild.appendChild(pagesElement);
  divChild.appendChild(isReadElement);
  titleElement.textContent = book.title;
  authorElement.textContent = book.author;
  pagesElement.textContent = book.pages + " pages";
  isReadElement.textContent = book.read ? "already read" : "not read yet";
});
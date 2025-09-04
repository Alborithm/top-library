const myLibrary = [];

const booksContainer = document.querySelector(".books-container");
const newBook = document.querySelector("#new-book-button");
const dialog = document.querySelector("#new-book-dialog");
const confirmBtn = document.querySelector('#confirm-btn');
const titleInput = document.querySelector('#book-title');
const authorInput = document.querySelector('#book-author');
const pagesInput = document.querySelector('#book-pages');
const readInput = document.querySelector('#book-read');

newBook.addEventListener('click', () => dialog.showModal());
confirmBtn.addEventListener('click', (event) => {
  event.preventDefault();
  let title = titleInput.value;
  let author = authorInput.value;
  let pages = authorInput.value;
  let read = readInput.checked;
  console.log(read);
  addBookToLibrary(new Book(title, author, pages, read));

  titleInput.value = "";
  authorInput.value = "";
  pagesInput.value = 0;
  readInput.checked = false;
  dialog.close();
});

function Book(title, author, pages, read) {
  this.title = title,
  this.author = author,
  this.pages = pages,
  this.read = read
  this.id = crypto.randomUUID();
}

function addBookToLibrary(book) {
  myLibrary.push(book);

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
}

// addBookToLibrary( new Book('The Hobbit', 'J.R.R Tolkien', 259, false));
// addBookToLibrary( new Book('Narnia', 'C.S. Lewis', 89, true));



// myLibrary.forEach(book => {
//   const divChild = document.createElement("div")
//   const titleElement = document.createElement("h2");
//   const authorElement = document.createElement("h3");
//   const pagesElement = document.createElement("p");
//   const isReadElement = document.createElement("p");

//   booksContainer.appendChild(divChild);
//   divChild.appendChild(titleElement);
//   divChild.appendChild(authorElement);
//   divChild.appendChild(pagesElement);
//   divChild.appendChild(isReadElement);
//   titleElement.textContent = book.title;
//   authorElement.textContent = book.author;
//   pagesElement.textContent = book.pages + " pages";
//   isReadElement.textContent = book.read ? "already read" : "not read yet";
// });
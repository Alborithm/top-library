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

function Book(title, author, pages) {
  this.title = title,
  this.author = author,
  this.pages = pages,
  this.read = false
  this.id = crypto.randomUUID();
}

function addBookToLibrary(book) {
  myLibrary.push(book);

  const divChild = document.createElement("div")
  const titleElement = document.createElement("h2");
  const authorElement = document.createElement("h3");
  const pagesElement = document.createElement("p");
  const isReadElement = document.createElement("p");
  const divButtonContainer = document.createElement("div");
  const deleteButton = document.createElement("button");
  const toggleStatusButton = document.createElement("button");

  divChild.className = "book-item";
  divButtonContainer.className = "book-button-container";
  toggleStatusButton.className = "toggle-button";
  toggleStatusButton.textContent = "Done";

  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete";
  
  booksContainer.appendChild(divChild);
  divChild.appendChild(titleElement);
  divChild.appendChild(authorElement);
  divChild.appendChild(pagesElement);
  divChild.appendChild(isReadElement);

  divButtonContainer.appendChild(toggleStatusButton);
  divButtonContainer.appendChild(deleteButton);

  divChild.appendChild(divButtonContainer);

  divChild.dataset.bookId = book.id;
  titleElement.textContent = book.title;
  authorElement.textContent = book.author;
  pagesElement.textContent = book.pages + " pages";
  isReadElement.textContent = book.read ? "done" : "not read"; /* setting read to false as default so this should not be necessary  */
  isReadElement.className = "read-status"; /* class to select the tag and further style it */

  toggleStatusButton.addEventListener('click', () => {
    toggleReadStatus(divChild.dataset.bookId);
  })

  deleteButton.addEventListener('click', () => {
    deleteBookFromLibrary(divChild.dataset.bookId);
  });
}

function toggleReadStatus(bookId) {
  const bookIndex = myLibrary.findIndex(book => bookId === bookId);
  console.log(bookId);
  const bookReadElement = document.querySelector(`[data-book-id='${bookId}'] .read-status`);
  const bookToggleStatus = document.querySelector(`[data-book-id='${bookId}'] .toggle-button`);
  console.log(bookReadElement);

  let newStatus = !myLibrary[bookIndex].read;
  myLibrary[bookIndex].read = newStatus;

  // bookReadElement.childNodes()
  bookReadElement.textContent = newStatus ? "done" : "not read";
  bookToggleStatus.textContent = newStatus ? "Not done" : "Done";
}

function deleteBookFromLibrary(bookId) {
  const bookElement = document.querySelector(`[data-book-id='${bookId}']`);
  bookElement.remove();

  // console.log(myLibrary.findIndex(book => bookId === book.id));

  myLibrary.splice(myLibrary.findIndex(book => book.id === bookId), 1);

  console.log(myLibrary);
}
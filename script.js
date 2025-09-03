const myLibrary = [];

function Book(title, author, pages, read) {
  this.title = title,
  this.author = author,
  this.pages = pages,
  this.read = read
}

function addBookToLibrary(book) {
  myLibrary.push(book)
}

addBookToLibrary( new Book('The Hobbit', 'J.R.R Tolkien', 259, false));
addBookToLibrary( new Book('Narnia', 'C.S. Lewis', 89, true));
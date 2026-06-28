const myLibrary = [];
let bookCounter = 0;

class book{
    constructor (name, author, pages, state) {
        this.id = 'book-' + crypto.randomUUID();
        this.name = name;
        this.author = author;
        this.pages = pages;
        }
}

function addBookToLibrary() {
  myLibrary.push(new book('The Prince', 'Machiavelli', 164));
  myLibrary.push(new book('Animal Farm', 'George Orwell', 141));
}

const grid = document.getElementById('bookGrid');
const addBtn = document.querySelector('.add-btn');
const dialog = document.querySelector('dialog');
const nameD = document.getElementById('name');
const authorD = document.getElementById('author');
const pagesD = document.getElementById('pages');
const submitInput = document.querySelector('.sub');
const canceler = document.querySelector('.canceler');

function renderBook(book) {
  bookCounter++;

  const card = document.createElement('div');
  card.className = 'book-card';
  card.id = book.id;

  const num = document.createElement('div');
  num.className = 'book-number';
  num.textContent = 'No. ' + String(bookCounter).padStart(2, '0');

  const title = document.createElement('div');
  title.className = 'book-title';
  title.textContent = book.name;

  const author = document.createElement('div');
  author.className = 'book-author';
  author.textContent = book.author;

  const pages = document.createElement('div');
  pages.className = 'book-pages';
  pages.textContent = book.pages + ' pages';

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const statusBtn = document.createElement('button');
  statusBtn.addEventListener('click', () => {
    const reading = statusBtn.classList.toggle('read-state');
    statusBtn.textContent = reading ? 'Read ✓' : 'Not read yet';
    const idx = myLibrary.findIndex(b => b.id === book.id);
    if (idx !== -1) myLibrary[idx].state = reading ? 'read' : 'not read';
  });

  const delBtn = document.createElement('button');
  delBtn.className = 'btn-delete';
  delBtn.textContent = 'remove';
  delBtn.addEventListener('click', () => {
    const idx = myLibrary.findIndex(b => b.id === book.id);
    if (idx !== -1) myLibrary.splice(idx, 1);
    card.remove();
  });

  actions.appendChild(statusBtn);
  actions.appendChild(delBtn);
  card.append(num, title, author, pages, actions);
  grid.appendChild(card);
}

addBookToLibrary();
myLibrary.forEach(renderBook);

addBtn.addEventListener('click', () => {
  dialog.showModal();
});

canceler.addEventListener('click', () => {
  dialog.close();
  clearInputs();
});

submitInput.addEventListener('click', (e) => {
  e.preventDefault();
  if (!nameD.value.trim()) return;
  const nbook = new book(
    nameD.value.trim(),
    authorD.value.trim() || 'Unknown',
    pagesD.value.trim() || '?',
  );
  myLibrary.push(nbook);
  renderBook(nbook);
  dialog.close();
  clearInputs();
});

function clearInputs() {
  nameD.value = '';
  authorD.value = '';
  pagesD.value = '';
}
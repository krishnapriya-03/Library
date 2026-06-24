function logout() {
    window.location.href = "index.html";
}

let editId = null;

function addBook() {

    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;
    let category = document.getElementById("category").value;
    let year = document.getElementById("year").value;

    if (!title || !author || !category || !year) {
        alert("Please fill all fields");
        return;
    }

    let books =
        JSON.parse(localStorage.getItem("books")) || [];

    if (editId) {

        books = books.map(book => {
            if (book.id === editId) {
                return {
                    id: editId,
                    title,
                    author,
                    category,
                    year
                };
            }
            return book;
        });

        editId = null;

    } else {

        const book = {
            id: Date.now(),
            title,
            author,
            category,
            year
        };

        books.push(book);
    }

    localStorage.setItem(
        "books",
        JSON.stringify(books)
    );

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("category").value = "";
    document.getElementById("year").value = "";

    displayBooks();
}

function displayBooks() {

    let books =
        JSON.parse(localStorage.getItem("books")) || [];

    let output = "";

    books.forEach(book => {

        output += `
        <div class="book-card">

            <h3>${book.title}</h3>

            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Year:</strong> ${book.year}</p>

            <button onclick="editBook(${book.id})">
                Edit
            </button>

            <button onclick="deleteBook(${book.id})">
                Delete
            </button>

        </div>
        `;
    });

    document.getElementById("bookList").innerHTML = output;
}

function editBook(id) {

    let books =
        JSON.parse(localStorage.getItem("books")) || [];

    let book = books.find(book => book.id === id);

    document.getElementById("title").value = book.title;
    document.getElementById("author").value = book.author;
    document.getElementById("category").value = book.category;
    document.getElementById("year").value = book.year;

    editId = id;
}

function deleteBook(id) {

    let books =
        JSON.parse(localStorage.getItem("books")) || [];

    books = books.filter(book => book.id !== id);

    localStorage.setItem(
        "books",
        JSON.stringify(books)
    );

    displayBooks();
}

displayBooks();
// Tableau des livres (fake database)
let books = [
    { id: 1, title: "Node.js Basics", author: "Ali", price: 100 },
    { id: 2, title: "Learn React", author: "Sara", price: 150 }
];

// GET ALL
export const getAllBooks = (req, res) => {
    res.status(200).json(books);
};

// GET BY ID
export const getBookById = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book)
        return res.status(404).json({ message: "Book not found" });

    res.json(book);
};

// CREATE
export const createBook = (req, res) => {
    const { title, author, price } = req.body;

    if (!title || !author || !price)
        return res.status(400).json({ message: "Missing required fields" });

    const newBook = {
        id: books.length ? books[books.length - 1].id + 1 : 1,
        title,
        author,
        price
    };

    books.push(newBook);
    res.status(201).json(newBook);
};

// UPDATE
export const updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book)
        return res.status(404).json({ message: "Book not found" });

    const { title, author, price } = req.body;

    if (title) book.title = title;
    if (author) book.author = author;
    if (price) book.price = price;

    res.json(book);
};

// DELETE
export const deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === id);

    if (index === -1)
        return res.status(404).json({ message: "Book not found" });

    books.splice(index, 1);
    res.json({ message: "Book deleted successfully" });
};
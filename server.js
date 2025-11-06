const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Path to db.json
const dbPath = path.join(__dirname, 'db.json');

// Helper function to read data from db.json
const readData = () => {
  try {
    const data = fs.readFileSync(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return { books: [] };
  }
};

// Helper function to write data to db.json
const writeData = (data) => {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
};

// Helper function to generate next ID
const getNextId = (books) => {
  if (books.length === 0) return 1;
  return Math.max(...books.map(book => book.id)) + 1;
};

// GET /books - Fetch all books
app.get('/books', (req, res) => {
  const data = readData();
  res.status(200).json(data.books);
});

// GET /books/:id - Fetch a single book by id
app.get('/books/:id', (req, res) => {
  const data = readData();
  const bookId = parseInt(req.params.id);
  const book = data.books.find(b => b.id === bookId);
  
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  
  res.status(200).json(book);
});

// POST /books - Add a new book
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;
  
  // Validate required fields
  if (!title || !author || !year) {
    return res.status(400).json({ 
      message: 'Missing required fields: title, author, and year are required' 
    });
  }
  
  // Validate year is a number
  if (typeof year !== 'number' || year < 0) {
    return res.status(400).json({ 
      message: 'Year must be a valid positive number' 
    });
  }
  
  const data = readData();
  const newBook = {
    id: getNextId(data.books),
    title: title.trim(),
    author: author.trim(),
    year: year
  };
  
  data.books.push(newBook);
  
  if (writeData(data)) {
    res.status(201).json(newBook);
  } else {
    res.status(500).json({ message: 'Error saving book' });
  }
});

// PUT /books/:id - Update a book
app.put('/books/:id', (req, res) => {
  const data = readData();
  const bookId = parseInt(req.params.id);
  const bookIndex = data.books.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  
  const { title, author, year } = req.body;
  
  // Validate required fields
  if (!title || !author || !year) {
    return res.status(400).json({ 
      message: 'Missing required fields: title, author, and year are required' 
    });
  }
  
  // Validate year is a number
  if (typeof year !== 'number' || year < 0) {
    return res.status(400).json({ 
      message: 'Year must be a valid positive number' 
    });
  }
  
  // Update the book
  data.books[bookIndex] = {
    id: bookId,
    title: title.trim(),
    author: author.trim(),
    year: year
  };
  
  if (writeData(data)) {
    res.status(200).json(data.books[bookIndex]);
  } else {
    res.status(500).json({ message: 'Error updating book' });
  }
});

// DELETE /books/:id - Delete a book
app.delete('/books/:id', (req, res) => {
  const data = readData();
  const bookId = parseInt(req.params.id);
  const bookIndex = data.books.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  
  const deletedBook = data.books.splice(bookIndex, 1)[0];
  
  if (writeData(data)) {
    res.status(200).json({ 
      message: 'Book deleted successfully',
      book: deletedBook 
    });
  } else {
    res.status(500).json({ message: 'Error deleting book' });
  }
});

// GET /books/author/:authorName - Fetch books by author (case-insensitive)
app.get('/books/author/:authorName', (req, res) => {
  const data = readData();
  const authorName = req.params.authorName.toLowerCase();
  const books = data.books.filter(book => 
    book.author.toLowerCase().includes(authorName)
  );
  
  if (books.length === 0) {
    return res.status(404).json({
      success: false,
      message: 'No books found for this author'
    });
  }
  
  res.status(200).json(books);
});

// GET /books/year/:year - Fetch books by year
app.get('/books/year/:year', (req, res) => {
  const data = readData();
  const year = parseInt(req.params.year);
  const books = data.books.filter(book => book.year === year);
  
  if (books.length === 0) {
    return res.status(404).json({
      success: false,
      message: 'No books found for this year'
    });
  }
  
  res.status(200).json(books);
});

// GET /books/search/:keyword - Search books by keyword (case-insensitive)
app.get('/books/search/:keyword', (req, res) => {
  const data = readData();
  const keyword = req.params.keyword.toLowerCase();
  const books = data.books.filter(book => 
    book.title.toLowerCase().includes(keyword) || 
    book.author.toLowerCase().includes(keyword)
  );
  
  if (books.length === 0) {
    return res.status(404).json({
      success: false,
      message: 'No books found matching the keyword'
    });
  }
  
  res.status(200).json(books);
});

// Extra Challenge: Multiple filters - GET /books/author/:authorName/year/:year
app.get('/books/author/:authorName/year/:year', (req, res) => {
  const data = readData();
  const authorName = req.params.authorName.toLowerCase();
  const year = parseInt(req.params.year);
  
  const books = data.books.filter(book => 
    book.author.toLowerCase().includes(authorName) && book.year === year
  );
  
  if (books.length === 0) {
    return res.status(404).json({
      success: false,
      message: 'No books found for this author and year combination'
    });
  }
  
  res.status(200).json(books);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}`);
});
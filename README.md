# Book Management API

A RESTful API built with Node.js and Express for managing books with full CRUD operations and dynamic routing capabilities.

## Features

- Complete CRUD operations for books
- Dynamic routing with filters
- Case-insensitive search
- JSON file-based storage
- Input validation
- Error handling

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Start the server
```bash
npm start
```

Or for development with auto-restart:
```bash
npm run dev
```

The server will run on `http://localhost:3000`

## API Endpoints

### Basic CRUD Operations

#### GET /books
Fetch all books
- **Status**: 200
- **Response**: Array of all books

#### GET /books/:id
Fetch a single book by ID
- **Status**: 200 (found) | 404 (not found)
- **Response**: Book object or error message

#### POST /books
Add a new book
- **Body**: `{ "title": "string", "author": "string", "year": number }`
- **Status**: 201 (created) | 400 (invalid data)
- **Response**: Created book object

#### PUT /books/:id
Update an existing book
- **Body**: `{ "title": "string", "author": "string", "year": number }`
- **Status**: 200 (updated) | 404 (not found) | 400 (invalid data)
- **Response**: Updated book object

#### DELETE /books/:id
Delete a book
- **Status**: 200 (deleted) | 404 (not found)
- **Response**: Success message with deleted book

### Dynamic Routing

#### GET /books/author/:authorName
Fetch all books by a specific author (case-insensitive)
- **Example**: `/books/author/James Clear`
- **Status**: 200 (found) | 404 (no books found)

#### GET /books/year/:year
Fetch all books published in a specific year
- **Example**: `/books/year/2018`
- **Status**: 200 (found) | 404 (no books found)

#### GET /books/search/:keyword
Search books by keyword in title or author (case-insensitive)
- **Example**: `/books/search/habits`
- **Status**: 200 (found) | 404 (no matches)

#### GET /books/author/:authorName/year/:year
Fetch books by author and year combination (case-insensitive)
- **Example**: `/books/author/James Clear/year/2018`
- **Status**: 200 (found) | 404 (no matches)

## Data Format

Books are stored in `db.json` with the following structure:

```json
{
  "books": [
    {
      "id": 1,
      "title": "Atomic Habits",
      "author": "James Clear",
      "year": 2018
    }
  ]
}
```

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Testing

You can test the API using tools like Postman, curl, or any HTTP client.

### Example curl commands:

```bash
# Get all books
curl http://localhost:3000/books

# Add a new book
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"The 7 Habits","author":"Stephen Covey","year":1989}'

# Search by author
curl http://localhost:3000/books/author/James%20Clear

# Search by year
curl http://localhost:3000/books/year/2018
```
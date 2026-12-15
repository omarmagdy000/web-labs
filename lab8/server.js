const dns = require('dns');
const express = require('express');
const mongoose = require('mongoose');
const Books = require('./models/BookSchema');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();
app.use(express.json());

const uri = 'mongodb://omarmagdy006_db_user:4H1h3FUfnPNHAxOh@ac-raj95gg-shard-00-00.x8ipdxa.mongodb.net:27017,ac-raj95gg-shard-00-01.x8ipdxa.mongodb.net:27017,ac-raj95gg-shard-00-02.x8ipdxa.mongodb.net:27017/?ssl=true&authSource=admin&retryWrites=true&w=majority';

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Successful Connection to MongoDB');
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();

// Endpoint 1: GET all books (READ)
app.get('/books', async (req, res) => {
  try {
    const allBooks = await Books.find();
    res.json(allBooks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Endpoint 2: GET a single book by MongoDB _id (READ)
app.get('/books/:id', async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);

    if (!book) {
      return res.status(404).send('Book not found');
    }

    res.json(book);
  } catch (error) {
    res.status(400).send('Invalid book ID');
  }
});

// Endpoint 3: POST a new book (CREATE)
app.post('/books', async (req, res) => {
  try {
    const { title, author, year, available } = req.body;

    if (!title || !author) {
      return res.status(400).send('Title and author are required');
    }

    const newBook = await Books.create({
      title,
      author,
      year,
      available: available ?? true
    });

    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Endpoint 4: DELETE a book by MongoDB _id (DELETE)
app.delete('/books/:id', async (req, res) => {
  try {
    const result = await Books.deleteOne({ _id: req.params.id });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.json({ message: 'Book deleted successfully', result });
  } catch (error) {
    res.status(400).json({ message: 'Invalid book ID' });
  }
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});

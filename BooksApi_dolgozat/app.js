import express from 'express';
import * as db from './data/db.js';

const PORT = 3010;

const app = express();

app.use(express.json());

app.get("/books", (req, res) => {
    const books = db.getBooks();
    res.status(200).json(books);
})

app.post("/books", (req, res) => {
    const {title, author, year} = req.body;
    if(!title || !author || !year){
        return res.status(400).json('Missing credentials')
    }
    const book = db.saveBooks(saved.lastInsertedRowId)
    res.status(201).json(book)
})

app.get("/books/:id", (req, res) => {
    const book = db.getBooks(req.params.id)
    if(!book){
        return res.status(404).json('Book is not found')
    }
})

app.put("/books/:id", (req, res) => {
    if(!id){
        return res.status(404).json('Book is not found')
    }
})
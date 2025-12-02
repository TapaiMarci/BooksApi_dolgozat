import Database from "better-sqlite3";

const db = new Database('./data/database.sqlite')

db.prepare(`CREATE TABLE IF NOT EXISTS books(
    id INTEGER PRIMARY KEY,
    title TEXT,
    author TEXT,
    year INTEGER
)`).run()

export const getBooks = () => db.prepare('SELECT * FROM books').all();
export const saveBooks = (title, author, year) => db.prepare('INSERT INTO books (title, authot, year) VALUES (?, ?, ?,)').run(title, author, year);
export const getBooksById = (id) => db.prepare('SELECT * FROM books WHERE id = ?').get(id);
export const updateBooks = (id, title, author, year) => db.prepare('UPDATE books SET title = ?, author = ?, year = ?, WHERE id = ?').run(title, author, year, id);

const books = [
    id = 1,  title = "The Shining", author = "Stephen King", year = 1977,
    id = 2,  title = "Kobalt", author = "Frei Tamás", year = 2025,
    id = 3,  title = "Nincs hatalmad felettem", author = "David Goggins", year = 2020,
]
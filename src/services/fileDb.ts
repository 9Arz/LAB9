import fs from "fs";
import path from "path";
import { Book, DbShape } from "../models/Book";

const dbPath = path.join(process.cwd(), "data", "books.json");

function readDb(): DbShape {
    try {
        const fileText = fs.readFileSync(dbPath, "utf-8");
        return JSON.parse(fileText);
    } catch (err) {
        if ((err as any).code === "ENOENT") {
            fs.mkdirSync(path.dirname(dbPath), { recursive: true });
            fs.writeFileSync(dbPath, JSON.stringify({ books: [] }, null, 2), "utf-8");
            return { books: [] };
        }
        throw err;
    }
}

function writeDb(db: DbShape) {
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export const getAllBooks = (): Book[] => readDb().books;

export const addBook = (bookName: string): Book => {
    const db = readDb();
    const exists = db.books.some(b => b.bookName.toLowerCase() === bookName.toLowerCase());
    if (exists) throw new Error("Book already exists");

    const maxBookNo = db.books.reduce((max, b) => Math.max(max, b.bookNo), 0);
    const newBook: Book = { bookNo: maxBookNo + 1, bookName };
    db.books.push(newBook);
    writeDb(db);
    return newBook;
};

export const searchBooks = (keyword: string): Book[] => {
    return readDb().books.filter(b => 
        b.bookName.toLowerCase().includes(keyword.toLowerCase())
    );
};

export const deleteBookByNo = (bookNo: number): boolean => {
    const db = readDb();
    const initialLength = db.books.length;
    db.books = db.books.filter(b => b.bookNo !== bookNo);
    
    if (db.books.length < initialLength) {
        writeDb(db);
        return true;
    }
    return false;
};
import { Request, Response } from "express";
import * as bookService from "../services/fileDb";

// GET /
export const renderHome = (req: Request, res: Response) => {
    res.render("index");
};

// GET /books
export const listBooks = (req: Request, res: Response) => {
    const books = bookService.getAllBooks();
    res.render("book", { books }); 
};

// GET /books/search
export const searchBooks = (req: Request, res: Response) => {
    const keyword = (req.query.name as string || "").trim();
    const books = bookService.searchBooks(keyword);
    res.render("book", { books });
};

// POST /books
export const createBook = (req: Request, res: Response) => {
    const name = (req.body.bookName as string || "").trim();
    if (!name) return res.status(400).send("Name is required");
    
    try {
        bookService.addBook(name);
        res.redirect("/books"); 
    } catch (e: any) {
        res.status(400).send(e.message);
    }
};

export const removeBook = (req: Request, res: Response) => {
    const bookNo = Number(req.params.bookNo);
    bookService.deleteBookByNo(bookNo);
    res.redirect("/books");
};
import express from "express";
import path from "path";
import * as bookCtrl from "./controllers/bookController";

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", bookCtrl.renderHome);
app.get("/books", bookCtrl.listBooks);
app.get("/books/search", bookCtrl.searchBooks);
app.post("/books", bookCtrl.createBook);

app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
app.post("/books/delete/:bookNo", bookCtrl.removeBook);
import { Router , Request , Response } from "express"
import { addBook, getBooks, updateBook } from "../controllers/book.controllers"

const bookRouter = Router()

bookRouter.get("/get-books" , getBooks)
bookRouter.post("/add-book", addBook)
bookRouter.put("/update-books/:id", updateBook)

export default bookRouter
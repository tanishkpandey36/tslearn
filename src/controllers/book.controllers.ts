import {Request , Response} from 'express'
import { Book } from '../models/book'
import { Interface } from 'node:readline'



interface IResponse {
    success: boolean,
    message: string,
    data?:any
}

export const getBooks = async (req : Request,res:Response) => {


    try {
        
        const books = await Book.find()
        return res.status(200).json({success:true , message:"Book found" , data:books } as IResponse)

        if(!books) {
            return res.status(404).json({success : false , message:"Noo Books found"} as IResponse)
        }


    } catch (error) {
        return res.status(500).json({success:false , message:"Internal server Error "} as IResponse)
    }


    return res.json({success : false , message: "No Books Found"} as IResponse )
}


export const addBook = async (res:Response , req:Request) => {
    const { name , author , publishYear , description } = req.body

    try {
        const book =  await Book.create({
            
            name,
            author,
            publishYear,
            description 
        })

        console.log(name)
        return res.status(201).json({success:true , message:"Book added" , data:book } as IResponse)
    } catch (error:any) {
        return res.status(500).json({success: false , message : error.message})
    }
}

export const updateBook = async (res:Response , req:Request ) => {
    const {id} = req.params

    const {name , author , publishYear, description} = req.body

    try {

        const book = await Book.findByIdAndUpdate(id , {name , author , publishYear, description})

        if(!book) return res.status(404).json({success:false , message: "Book Not Found"} as IResponse)

        return res.status(200).json({success: true , message:"Book updated " , data: book} as IResponse)
        
    } catch (error : any) {
        return res.status(500).json({success:false , message: error.message } as IResponse)
    }
}
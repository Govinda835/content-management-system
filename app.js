// content management system (CMS) project start
const express = require("express")
const app = express()

const { connectToDatabase } = require("./database/database")
const { Book } = require("./model/bookModel")
Book()

//multerConfig imports
const {multer, storage} = require('./middleware/multerConfig.js')
const upload = multer({storage : storage})


app.use(express.json())

connectToDatabase()

app.get("/",(req, res)=>{
    res.send("hello i am from home page...")
})

app.get("/contact",(req,res)=>{
    res.json({
        name : "Govinda Chaudhary",
        address : "bardiya",
        phoneNumber : 9864869949,
        email : "chaudharygovinda835@gmail.com"
    })
})


// create 
app.post("/book", upload.single("image"), async(req,res)=>{
    
    const {bookName, bookPrice, isbnNumber, authorName, publishedAt, publication, language} = req.body
    const filename = req.file.filename
    console.log(bookName);
    
    try {
        await Book.create({
        bookName : bookName,
        bookPrice : bookPrice,
        isbnNumber : isbnNumber,
        authorName : authorName,
        publishedAt : publishedAt,
        publication : publication,
        language : language,
        image : filename,
    })
    res.status(201).json({
        message : "Book detail created successfully"
    })
    } catch (error) {
        res.status(404).json({
            message : "Error while adding...."
        })
        console.log(`Error = ${error}`)
    }
})

// all read 
app.get("/book", async (req,res)=>{

   const books = await Book.find() // return array

//    const name = books.map(function(book){  // practice
//     return book.bookName
//    })
//    console.log(`Books Name = ${name}`); 
    
res.status(200).json({
    message : "Books fetched successfully..",
    datas : books
})
if(!books){
    res.status(404).json({
        message : "nothing found.. "
    })
}

})

// single read
app.get("/book/:id", async (req,res)=>{
   const id =  req.params.id
   console.log(id);
   
   const book = await Book.findById(id) // return object garxa
   console.log(book);

   try {
    if(!book){
    res.status(404).json({
        message : "nothing found (data not found).."
    })
   }
   else{
    res.status(200).json({
    message : "single book triggered...",
    data : book
   })
   }
    
   } catch (error) {
    res.status(404).json({
        message : "something went wrong (nothing found)"
    })
   } 
})

// delete operation
app.delete("/book/:id", async (req, res)=>{
   const id = req.params.id
   //await Book.findByIdAndDelete(id)
   try {
    await Book.findByIdAndDelete(id)
    res.status(200).json({
        message : "Data deleted successfull..."
    })
   } catch (error) {
    res.status(404).json({
        message : "Error, Data not deleted!!!"
    })
   }
})

app.get("/book/:id", (req, res)=>{
    const id = req.params.id
    
})

app.use(express.static("./storage/"))

const port = 3000
app.listen(port, ()=>{
    console.log(`The project is running on port number ${port}`);
    
})  
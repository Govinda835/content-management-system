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

const fs = require("fs")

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
    let fileName;
    if(!req.file){
        fileName = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL8uAzZabMYDSkr31EjnWIzNk4I1_Q9WZL9G_SHzC27_06CRCBx34EwVk&s"
    }
    else{
        fileName = "http://localhost:3000/" + req.file.filename
    }
    
    try {
        await Book.create({
        bookName : bookName,
        bookPrice : bookPrice,
        isbnNumber : isbnNumber,
        authorName : authorName,
        publishedAt : publishedAt,
        publication : publication,
        language : language,
        image : fileName,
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
    data : book,
   })
   }
    
   } catch (error) {
    res.status(404).json({
        message : "something went wrong (nothing found)"
    })
   } 
})

// delete operation
app.delete("/book/:id", upload.single("image"), async (req, res)=>{
   const id = req.params.id
   //await Book.findByIdAndDelete(id)
   const oldDatas = await Book.findById(id)
   console.log(oldDatas)
   const oldImagePath = oldDatas.image
   const imagePath = "http://localhost:3000/".length
   const originalImagePath = oldImagePath.slice(imagePath)
   fs.unlink("./storage/"+originalImagePath, (err)=>{
    if(err){
        console.log("error deleting image",err)
    }
   })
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

// update operation

app.patch('/book/:id', upload.single("image"), async (req, res)=>{
    const id = req.params.id // kun book update garne id ho yo
    const {bookName, bookPrice, authorName, publishedAt, publication, isbnNumber, language} = req.body
    const oldDatas = await Book.findById(id)
   if(req.file){
    const oldImagePath = oldDatas.image
    const localHostUrl = "http://localhost:3000/".length
    const originalImagePath = oldImagePath.slice(localHostUrl)
    fs.unlink(`./storage/${originalImagePath}`,(err)=>{
        if(err){
            console.log(`Error = ${err}`)
        }
        else{
            console.log("File updated successfully...")
        }
    })
    fileName = "http://localhost:3000/" + req.file.filename
   }
    await Book.findByIdAndUpdate(id,{
        bookName,
        bookPrice, 
        authorName,
        publishedAt,
        publication, 
        isbnNumber,
        language,
        image : fileName
    })
   res.status(200).json({
    message : "Book updated successfully..."
   })
})

app.use(express.static("./storage/"))

const port = 3000
app.listen(port, ()=>{
    console.log(`The project is running on port number ${port}`);
    
})  




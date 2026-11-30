const multer = require("multer")

const storage = multer.diskStorage({
    destination : function(req,file,cb){
        console.log(file)
        const allowedFileTypes = ['image/png','image/jpeg', 'image/jpg']
        if(!allowedFileTypes.includes(file.mimetype)){
            cb(new Error("This file is not supported!!!")) // cb(error)
            return
        }
        cb(null,'./storage') // cb(error, success)
    },
    filename: function(req, file, cb){
        cb(null, Date.now() + "_" + file.originalname)
    }
})

module.exports={
    storage : storage,
    multer : multer
}


const multer = require('multer')

const storage = multer.diskStorage({

    destination: (req,file,cb)=>{
        cb(null,'public/uploads')
    },

    filename:(req,file,cb)=>{
        if(file.mimetype!='image/jpeg' && file.mimetype!='image/png'){
            return cb(new Error('Only JPG and PNG File Allowed'))
        }
        cb(null,Date.now() +'-'+ file.originalname)
    }
})

const upload = multer({storage})

module.exports = {upload}


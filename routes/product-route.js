const express = require('express')
const router = express.Router()

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: function (req, file, cb) {
    // Generate new filename: timestamp + random number + extension
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

const {saveProduct,getProductById,updateProduct,deleteProduct,getAllProducts,saveUploadedFile} 
 = require ('../contoller/product-conroller')


router.get('/', getAllProducts);
router.get('/get_by_id/:id', getProductById);
router.post('/', saveProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.post('/file_save/:id',upload.single('filen'),saveUploadedFile);

module.exports = router;

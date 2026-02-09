import Product from '../models/productModel.js';
import ErrorHandler from '../utils/errorHandler.js';
import catchAsyncError from '../middlewares/catchAsyncError.js';
import apiFeature from '../utils/apiFeatures.js';

//get all products
export const getAllProducts = catchAsyncError(async (req, res) => {
    const resultsPerPage = 8;
    const productsCount = await Product.countDocuments();
    const apiFeatures = new apiFeature(Product.find(), req.query)    
        .search()
        .filter()
        .pagination(resultsPerPage);
    const products = await apiFeatures.query;
        res.status(200).json({
            success: true,
            count: products.length,
            data: products, productsCount

        });
    }) /*try .... catch (error) {                       //To avoid repetitive try catch blocks in every functions we will use error middleware
        res.status(500).json({
            success: false,
            error: error.message
        });
    }*/


//Create Product -- Admin
export const createProduct = catchAsyncError(async (req, res, next) =>  {
    //next - function to pass control to the next middleware
        const newProduct = await Product.create(req.body);
        res.status(201).json({
            success: true,
            data: newProduct
        });
    });

//Update Product -- Admin
export const updateProduct = catchAsyncError(async (req, res, next) =>  {

   let product =  await Product.findById(req.params.id)
   if(!product){
    return res.status(404).json({
    success : false,
    message : "Product Not Found"
   });
 }
   product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
    useFindAndModify: false
   });
   res.status(205).json({
    success : true,
    message : "Product Updated Successfully",
    product
   });
   })         

//Delete Product -- Admin
export const deleteProduct = catchAsyncError(async (req,res) => {
   const product =  await Product.findByIdAndDelete(req.params.id)
   if(!product){
    return res.status(404).json({
    success : false,
    message : "Product Not Found"
   });
 }
   res.status(200).json({
    success : true,
    message : "Product Deleted Successfully",
    product
   });
})       

//get product details
export const getProductDetails = catchAsyncError(async (req, res, next) =>   {
 
        const product = await Product.findById(req.params.id);
        if(!product){  
            return next(new ErrorHandler("Product Not Found", 404));
        }
    
        res.status(200).json({
            success: true,
            data: product   
        })

})


const catchAsyncError = (fn) => {    
    return function(req, res, next) {
        Promise.resolve(fn(req, res, next)).catch(next);
    }
}
//Promise .resolve() is used to handle both synchronous and asynchronous functions
//Promises in js represent the eventual completion (or failure) of an asynchronous operation and its resulting value.
export default catchAsyncError;
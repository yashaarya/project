import mongoose from 'mongoose';

const connectDB = () => {
mongoose.connect(process.env.MONGODB_URI, {
    // used to older versions of mongoose
   // useNewUrlParser: true,
   // useUnifiedTopology: true,
   // useCreateIndex: true,

}).then((data) => {
    console.log('MongoDB connected successfully:', data.connection.host);
})//.catch((err) => {
   // console.error('MongoDB connection error:', err);
}

export default connectDB;

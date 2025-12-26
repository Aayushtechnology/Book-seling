const mongoose = require("mongoose");
// title, description, price, duration, categoryId, image
const BookSchema = new mongoose.Schema(
    {
       Title :{
        type: String,
        required: true,
        unique: true
       },
         Description :{
        type: String, 
        required: true,
       },
         Price :{
        type: Number,
         },
            Duration :{
        type: String,
         },
         CategoryId :{
        type: String,
         },
        productImage: { type: String },
    },
    {
        timestamps: true
    }
);

const Book = mongoose.model("Book", BookSchema);
module.exports = Book;


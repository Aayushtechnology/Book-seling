const Book = require("../model/ServiceModel");

exports.createBookService = async (req, res) => {

    const { Title, Description, Price, Duration, CategoryId } = req.body;

    if (!Title || !Description || !Price ) {
        return res.status(400).json({
            message: "Please provide Title, Description, Price"
        });
    }
    const bookExists = await Book.findOne({ Title: Title });
    if (bookExists) {
        return res.status(400).json({
            message: "Book already exists"
        });
    }
    const book = await Book.create({
        Title,
        Description,
        Price,
        Duration,
        CategoryId
    });
    return res.status(201).json({
        message: "Book created successfully",
        book
    });
}
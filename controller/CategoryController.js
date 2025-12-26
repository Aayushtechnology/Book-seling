const Category = require('../model/CategoryModel');

exports.Category = async (req, res) => {
 const  {name } =  req.body

   if  (!name){
    return res.status(400).json ({
        massage : " please provide category name "
    })
   }
// check category already exists
    const  categoryExists = await Category.findOne({ name : name })

// if category exists
    if (categoryExists){
        return res.status(400).json ({
            massage : " category already exists "
        })
    }

// create category
    const category = await Category.create({ name : name })

    return res.status(201).json ({
        massage : " category created successfully ",
        category
    })



}
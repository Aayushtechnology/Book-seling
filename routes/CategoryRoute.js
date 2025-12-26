const { Category } = require("../controller/CategoryController");

const router = require("express").Router();




router.route("/Category").post(Category);

module.exports = router; 
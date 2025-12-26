const { createBookService } = require("../controller/ServiceController")
const isAuthention = require("../middleware/isAuthention")
const restrictTo = require("../middleware/restrictTo")
// const multer = require("multer")
const { storage, multer } = require("../middleware/multerConfig")
const upload = multer({ storage: storage })

const router = require("express").Router()

router.route("/").post(isAuthention, restrictTo("admin"), upload.single("productImage"),(createBookService))

module.exports = router
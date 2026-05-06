const express = require("express")
const cors = require("cors")
require("dotenv").config()
const bodyparser = require("body-parser")

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors({ origin: "*" }))

app.use(bodyparser.urlencoded({ extended: false }))

app.set("view engine", "ejs")
app.use(express.static("public"))
app.get("/get_all_product", (req, res) => {
    res.render("index")
})
const file_manager = require("./fs/file-manager")
const productRouter = require("./router/product.routes")
//Router
app.use(productRouter)
app.listen(process.env.PORT, () => {
    console.log("http://localhost:3000/get_all_product")
})
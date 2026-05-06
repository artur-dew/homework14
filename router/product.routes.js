const { Router } = require("express")
const productRouter = Router()

const { getAllProducts, addProduct, getOneProduct, updateProduct, deleteProduct } = require("../controller/product.controller")
productRouter.get("/get_all_product", getAllProducts)
productRouter.post("/add_product", addProduct)
productRouter.get("/get_one_product/:id", getOneProduct)
productRouter.post("/update_product/:id", updateProduct)
productRouter.get("/delete_product/:id", deleteProduct)

module.exports = productRouter
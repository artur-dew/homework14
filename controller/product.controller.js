const { read_file, write_file } = require("../fs/file-manager")
const { v4 } = require("uuid")

const getAllProducts = (req, res) => {
    const products = read_file("products.json")
    res.render("index", { products })
}

const addProduct = (req, res) => {
    const { name, price, description } = req.body
    const products = read_file("products.json")

    products.push({
        id: v4(),
        name,
        price,
        description
    })

    write_file("products.json", products)
    res.redirect("/get_all_product")
}

const getOneProduct = (req, res) => {
    const { id } = req.params
    const products = read_file("products.json")

    const foundedproduct = products.find(item => item.id == id)

    if (!foundedproduct) {
        return res.status(404).json({
            message: "product not found"
        })
    }

    res.render("details", { foundedproduct })
}

const updateProduct = (req, res) => {
    const { id } = req.params
    const { name, price, description } = req.body

    const products = read_file("products.json")

    const index = products.findIndex(item => item.id == id)

    if (index === -1) {
        return res.status(404).json({ message: "product not found" })
    }

    products[index] = {
        ...products[index],
        name,
        price,
        description
    }

    write_file("products.json", products)

    res.redirect("/get_all_product")
}

const deleteProduct = (req, res) => {
    const { id } = req.params
    const products = read_file("products.json")

    const filtered = products.filter(item => item.id != id)

    write_file("products.json", filtered)

    res.redirect("/get_all_product")
}

module.exports = {
    getAllProducts,
    addProduct,
    getOneProduct,
    updateProduct,
    deleteProduct
}
import express from 'express';
import Product from "./models/productManager.js";
import chalk from "chalk";

const PORT = 3000;

const productModel = new Product();

const app = express();
app.use(express.json());

app.get('/', (request, response) => {
    response.send('<h1>Bienvenido a nuestra sección de Discos músicales</h1>');
})

app.get('/api/products', async (req, res) => {
    const products = await productModel.getProducts();
    res.json({ status: 'ok', data: products });
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const product = await productModel.getProductById(id);

        if (!product) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
        }

        res.json({ status: 'ok', data: product });

    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error interno del servidor' });
    }
});

app.post('/api/products', async (req, res) => {
    try {
        const { id, name, description, price, stock } = req.body;

        if (!id || !name || !description || !price || !stock) {
            return res.status(400).json({ status: 'error', message: 'Todos los campos son obligatorios: id, name, description, price, stock' });
        }

        const newProduct = { id, name, description, price, stock };
        await productModel.addProduct(newProduct);

        res.status(201).json({ status: 'ok', data: newProduct });

    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error interno del servidor' });
    }
});

app.put('/api/products/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { name, description, price, stock } = req.body;

        if (!name || !description || !price || !stock) {
            return res.status(400).json({ status: 'error', message: 'Todos los campos son obligatorios: name, description, price, stock' });
        }

        const updatedProduct = await productModel.updateProductById(id, { name, description, price, stock });

        if (!updatedProduct || Object.keys(updatedProduct).length === 0) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
        }

        res.json({ status: 'ok', data: updatedProduct });

    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error interno del servidor' });
    }
});

app.delete('/api/products/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const product = await productModel.getProductById(id);

        if (!product) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
        }

        await productModel.deleteProductById(id);

        res.json({ status: 'ok', message: `Producto con ID ${id} eliminado correctamente` });

    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error interno del servidor' });
    }
});

app.listen(PORT, () => {
    console.log( chalk.green(`Servidor web en el puerto ${PORT}`) );
})

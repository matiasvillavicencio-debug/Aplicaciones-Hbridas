import fs from 'fs/promises';

class ProductManager {
    constructor() {
        this.path = './data/lista.json';
        this.products = [];
    }

    async readJSON() {
        try{
            const data = await fs.readFile(this.path);

            this.products = JSON.parse(data.toString());
        } catch(error){
            this.products = [];
        }
    }

    async saveJSON() {
        const data = JSON.stringify(this.products, null, 2);
        await fs.writeFile(this.path, data);
    }

    async addProduct(product) {
        await this.readJSON();
        const { id, name, description, price, stock } = product;

        if (!id || !name || !description || !price || !stock) {
            console.error("Error: Todos los campos son obligatorios.");
            return;
        }

        this.products.push(product);
        await this.saveJSON();
        console.log('Producto guardado correctamente.');
    }

    async getProducts() {
        await this.readJSON();
        return this.products;
    }

    async getProductById(id) {
        await this.readJSON();
        const product = this.products.find(p => p.id === id);

        if (!product) {
            console.error("Not found");
            return;
        }
        return product;
    }

    async deleteProductById(id) {
        await this.readJSON();
        const initialLength = this.products.length;
        this.products = this.products.filter(p => p.id !== id);

        if (this.products.length === initialLength) {
            console.error("Not found");
            return;
        }

        await this.saveJSON();
        console.log(`Producto con ID ${id} eliminado.`);
    }

    async updateProductById(id, updatedData) {
        await this.readJSON();
        const index = this.products.findIndex(p => p.id === id);

        if (index === -1) {
            console.error("Not found");
            return {};
        }

        this.products[index] = { ...updatedData, id }; 
        await this.saveJSON();
        return this.products[index];
    }
}

export default ProductManager;
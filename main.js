import ProductManager from './models/productManager.js';

const manager = new ProductManager();

const testing = async () => {
    console.log("Iniciando Pruebas. . . .");

    await manager.addProduct({
        id: 1,
        name: 'Thriller',
        description: 'Michael Jackson',
        price: 5000,
        stock: 20
    });

    const lista = await manager.getProducts();
    console.log("Lista completa:", lista);

    await manager.updateProductById(1, { 
        name: 'Thriller - Special Edition', 
        description: 'MJ', 
        price: 8000, 
        stock: 10 
    });

    console.log("Fin de Pruebas.");
};

testing();
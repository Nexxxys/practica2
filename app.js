const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


let products = [
    { id: 1, name: '1', price: 50000 },
    { id: 2, name: '2', price: 25000 },
    { id: 3, name: '3', price: 3000 },
    { id: 4, name: '4', price: 1500 }
];


app.use((req, res, next) => {
    console.log(`${new Date().toLocaleString()} - ${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.send('Добро пожаловать в API магазина! Доступные маршруты: /products');
});


app.get('/products', (req, res) => {
    res.json(products);
});


app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    
    res.json(product);
});


app.post('/products', (req, res) => {
    const { name, price } = req.body;
    

    if (!name || !price) {
        return res.status(400).json({ 
            message: 'Необходимо указать название и стоимость товара' 
        });
    }
    

    if (price <= 0) {
        return res.status(400).json({ 
            message: 'Стоимость товара должна быть положительным числом' 
        });
    }
    
    const newProduct = {
        id: Date.now(), 
        name: name,
        price: price
    };
    
    products.push(newProduct);
    res.status(201).json(newProduct);
});


app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    
    if (!product) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    
    const { name, price } = req.body;
    

    if (name !== undefined) {
        if (name.trim() === '') {
            return res.status(400).json({ 
                message: 'Название товара не может быть пустым' 
            });
        }
        product.name = name;
    }
    
    if (price !== undefined) {
        if (price <= 0) {
            return res.status(400).json({ 
                message: 'Стоимость товара должна быть положительным числом' 
            });
        }
        product.price = price;
    }
    
    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const productIndex = products.findIndex(p => p.id == req.params.id);
    
    if (productIndex === -1) {
        return res.status(404).json({ message: 'Товар не найден' });
    }
    
    const deletedProduct = products[productIndex];
    products = products.filter(p => p.id != req.params.id);
    
    res.json({ 
        message: 'Товар успешно удален', 
        deletedProduct: deletedProduct 
    });
});


app.listen(port, () => {
    console.log(`Сервер запущен на http://localhost:${port}`);
    console.log('Доступные маршруты:');
    console.log(`   GET    - http://localhost:${port}/products`);
    console.log(`   GET    - http://localhost:${port}/products/:id`);
    console.log(`   POST   - http://localhost:${port}/products`);
    console.log(`   PUT    - http://localhost:${port}/products/:id`);
    console.log(`   DELETE - http://localhost:${port}/products/:id`);
});
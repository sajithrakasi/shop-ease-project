
import express from 'express';
import db from '../config/db.js';

const router = express.Router();

// GET all products
router.get('/', (req, res) => {

    const sql = 'SELECT * FROM products';

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Failed to fetch products'
            });
        }

        res.status(200).json({
            success: true,
            products: results
        });

    });

});

// GET single product by ID
router.get('/:id', (req, res) => {

    const productId = req.params.id;

    const sql = 'SELECT * FROM products WHERE id = ?';

    db.query(sql, [productId], (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Failed to fetch product'
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            product: results[0]
        });

    });

});


// POST - Create a new product
router.post('/', (req, res) => {

    const {
        name,
        description,
        price,
        old_price,
        discount,
        rating,
        stock,
        category,
        image
    } = req.body;

    // Validate required fields
    if (!name || price === undefined || price === null) {
        return res.status(400).json({
            success: false,
            message: 'Product name and price are required'
        });
    }

    const sql = `
        INSERT INTO products
        (name, description, price, old_price, discount,
         rating, stock, category, image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        name,
        description || null,
        price,
        old_price ?? null,
        discount || null,
        rating ?? 0,
        stock ?? 0,
        category || null,
        image || null
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Failed to create product'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Product created successfully!',
            productId: result.insertId
        });

    });

});


// PUT - Update an existing product
router.put('/:id', (req, res) => {

    const productId = req.params.id;

    const {
        name,
        description,
        price,
        old_price,
        discount,
        rating,
        stock,
        category,
        image
    } = req.body;

    const sql = `
        UPDATE products
        SET
            name = ?,
            description = ?,
            price = ?,
            old_price = ?,
            discount = ?,
            rating = ?,
            stock = ?,
            category = ?,
            image = ?
        WHERE id = ?
    `;

    const values = [
        name,
        description,
        price,
        old_price,
        discount,
        rating,
        stock,
        category,
        image,
        productId
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Failed to update product'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully!'
        });

    });

});


// DELETE - Delete a product
router.delete('/:id', (req, res) => {

    const productId = req.params.id;

    const sql = 'DELETE FROM products WHERE id = ?';

    db.query(sql, [productId], (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Failed to delete product'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully!'
        });

    });

});


export default router;

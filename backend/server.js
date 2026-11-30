
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import authRoutes from './routes/authRoutes.js';
import contactRoutes from './routes/contactRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

// Test API
app.get('/', (req, res) => {
    res.send('ShopEase Backend is Running!');
});

// Test MySQL connection
app.get('/api/db-test', (req, res) => {

    db.query('SELECT DATABASE() AS databaseName', (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Database connection failed'
            });
        }

        res.json({
            success: true,
            message: 'MySQL connected successfully!',
            database: result[0].databaseName
        });

    });

});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`ShopEase server running on port ${PORT}`);
});

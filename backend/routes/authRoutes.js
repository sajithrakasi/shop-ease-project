
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../config/db.js';

const router = express.Router();

// POST - User Registration
router.post('/register', async (req, res) => {

    try {
        const { name, email, mobile, password } = req.body;

        // Validate required fields
        if (!name || !email || !mobile || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must contain at least 8 characters'
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanMobile = mobile.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email'
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users
            (name, email, mobile, password_hash)
            VALUES (?, ?, ?, ?)
        `;

        const values = [
            cleanName,
            cleanEmail,
            cleanMobile,
            hashedPassword
        ];

        db.query(sql, values, (err, result) => {

            if (err) {
                if (err.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({
                        success: false,
                        message: 'Email already registered'
                    });
                }

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: 'Registration failed'
                });
            }

            res.status(201).json({
                success: true,
                message: 'Registration successful!',
                userId: result.insertId
            });

        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: 'Something went wrong'
        });
    }

});


 // POST - User Login
router.post('/login', (req, res) => {

    const { email, password } = req.body;

    // Validate fields
    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Email and password are required'
        });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Find user by email
    const sql = 'SELECT * FROM users WHERE email = ?';

    db.query(sql, [cleanEmail], async (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: 'Login failed'
            });
        }

        // Check whether user exists
        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const user = results[0];

        // Compare password with stored hash
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d'
            }
        );

        // Send successful response
        res.status(200).json({
            success: true,
            message: 'Login successful!',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    });

});



export default router;

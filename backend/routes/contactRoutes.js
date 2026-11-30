
import express from 'express';
import db from '../config/db.js';

const router = express.Router();

router.post('/', (req, res) => {

    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required.'
        });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
        return res.status(400).json({
            success: false,
            message: 'Fields cannot contain only spaces.'
        });
    }

    const sql = `
        INSERT INTO contact_messages
        (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [cleanName, cleanEmail, cleanSubject, cleanMessage],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Unable to send your message.'
                });
            }

            res.status(201).json({
                success: true,
                message: 'Your message has been submitted successfully!',
                messageId: result.insertId
            });

        }
    );

});

export default router;

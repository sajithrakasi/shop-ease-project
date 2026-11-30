
import jwt from 'jsonwebtoken';

// Verify JWT token
export const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization;

    const token = authHeader?.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : null;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Access denied. Token required.'
        });
    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token.'
        });

    }
};


// Check whether the logged-in user is an admin
export const requireAdmin = (req, res, next) => {

    if (req.user?.role !== 'admin') {

        return res.status(403).json({
            success: false,
            message: 'Admin access required.'
        });

    }

    next();
};

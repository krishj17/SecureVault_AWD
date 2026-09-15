import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;


export const protectRoute = (req, res, next) => {
    // Get token from cookie.
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({message: 'No token provided, access denied.'});
    }
    
    try {
        // Verify the token
        const decoded = jwt.verify(token, JWT_SECRET);
        // Attach the userId to the request so the next functions can use it.
        req.user = decoded.userId;
        next();
        
    } catch (error) {
      res.status(401).json({ message: 'Invalid or expired token.' });
    };
};


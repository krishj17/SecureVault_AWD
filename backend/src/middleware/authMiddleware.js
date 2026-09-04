import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;


const protectRoute = (req, res, next) => {
    // Check if the request has an auth header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided, access denied.' });
    }
  
    const token = authHeader.split(' ')[1];
  
    try {
        // Verify the token
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // Attach the userId to the request so the next functions can use it.
        req.user = decoded.userId;
        
        // Move on to the actual route controller
        next();
    } catch (error) {
      res.status(401).json({ message: 'Invalid or expired token.' });
    };
};


const jwt = require('jsonwebtoken');

const JWT_SECRET_KEY = 'e209ade22f073dd3b432dcb9c7ff81b5';
const JWT_EXPIRES_IN = '5d';

module.exports = 
	{
                JWT_SECRET_KEY: JWT_SECRET_KEY,
                JWT_EXPIRES_IN: JWT_EXPIRES_IN,

                verifyToken(req, res, next) {
                const authHeader = req.headers["authorization"];                
                const token = authHeader && authHeader.split(" ")[1];
                if (token == null) return res.sendStatus(403);
                jwt.verify(token, JWT_SECRET_KEY, (err, user) => {
                        if (err) return res.sendStatus(404);
                        req.user = user;
                        next();
                });
                }       
}    
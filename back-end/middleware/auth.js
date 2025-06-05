const jwt = require('jsonwebtoken');


function authToken(req, res, next ) {
    const header = req.get('Authorization') || '';
    const token = header.replace(/^Bearer\s+/, '');
    if(!token) {
        return res.status(401).jsend.fail({ statuscode:401, message: 'No token is provided'});
    }
    try{
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: payload.id, email: payload.email, role: payload.role};
        next()
    } catch (err) {
        return res.status(401).jsend.fail({ statuscode: 401, message: 'Invalid or expired token'})
    }
}

module.exports = authToken; 
const jwt = require('jsonwebtoken')

module.exports = function(req, res, next ) {
    const token = req.cookies.token

    if(!token) {
        return res.redirect('/login')
    }
    try {
        const decodedToken = jwt.verify(token, 'hks2sjhKllls59jh0MuYssngs73hghgj6jKhLjyh')
        if(!decodedToken.isAdmin) {
            return res.redirect('/login')
        }
        req.user = decodedToken
        next()
    } catch (err) {
        return res.redirect('/login')
    }
}
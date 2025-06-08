function authGuard(req, res, next) {
    console.log('authGuard sees session:', req.session);
    if(req.session && req.session.token && req.session.user ) {
        return next()
    }
    req.flash('error_msg', 'Please log in first')
    return res.redirect('/login')
}

module.exports = { authGuard }
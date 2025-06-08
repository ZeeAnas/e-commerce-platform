
function isAuthenticated (req, res, next) {
    if(req.user) {
       return next()
    }
    return res.status(401).jsend.fail({ statuscode:401, message: 'You must be logged in to perform this action'})
}

// for normal user 
function isMember(req, res, next) {
    const role = req.user && req.user.role
    if(role && role.toLowerCase() === 'user') {
        return next();
    }
    return res.status(403).jsend.fail({  statuscode:403, message: 'Members only'})
}

// for admins
function isAdmin (req, res, next) {
    const role = req.user &&  req.user.role
    if(role && role.toLowerCase() === 'admin') {
        return next()
    }
    return res.status(403).jsend.fail({ statuscode:403, message: 'Admins only'})
}

module.exports = { isAuthenticated, isAdmin, isMember }
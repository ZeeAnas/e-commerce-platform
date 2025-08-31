require('dotenv').config()
var createError = require('http-errors');
var express = require('express');
var path = require('path');
const session = require('express-session');
const flash = require('connect-flash');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const authRouter = require('./routes/auth')
const dashboardRouter = require('./routes/dashboard')
const productsRouter = require('./routes/products')
const ordersRouter = require('./routes/orders')
const membershipsRouter = require('./routes/memberships')
const brandsRouter = require('./routes/brands')
const categoriesRouter = require('./routes/categories')
const {authGuard } = require('./middleware/authGuard')

var app = express();


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.use(cookieParser());
app.use(
  session({
    secret: process.env.JWT_SECRET || 'devsecret',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, sameSite: 'lax' }
  })
);
app.use(flash());

app.use((req, res, next) => {
  const s = req.flash('success_msg')
  const e = req.flash('error_msg')
  res.locals.success_msg = s.length ? s[0] : null 
  res.locals.error_msg = e.length ? e[0] : null 
  res.locals.user = req.session.user || null 
  next()
});

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', authGuard, usersRouter);
app.use('/', authRouter)
app.use('/dashboard', authGuard, dashboardRouter)
app.use('/products', authGuard, productsRouter)
app.use('/orders', authGuard, ordersRouter)
app.use('/memberships', authGuard, membershipsRouter )
app.use('/brands', authGuard, brandsRouter)
app.use('/categories', authGuard, categoriesRouter)

app.get('/', (req, res) => {
  res.redirect('/login')
})

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

/*const PORT = process.env.PORT_FRONTEND || 3002;
app.listen(PORT, () => {
  console.log(`Front-end listening on http://localhost:${PORT}`)
}); */
module.exports = app;

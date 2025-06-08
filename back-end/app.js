require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
const jsend = require('jsend')
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const db = require('./models')
const { seedInitialData } = require('./services/init.service')
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('./swagger-output.json')

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const cartRouter = require('./routes/cart')
const categoriesRouter = require('./routes/categories')
const brandsRouter = require('./routes/brands')
const initRouter = require('./routes/init')
const loginRouter = require('./routes/login')
const registrationRouter = require('./routes/registration')
const orderRouter = require('./routes/order')
const productsRouter = require('./routes/products')
const searchRouter = require('./routes/search')
const membershipsRouter = require('./routes/memberships');
const { log } = require('console');
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(jsend.middleware)
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerFile))



app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/cart', cartRouter)
app.use('/categories', categoriesRouter)
app.use('/brands', brandsRouter)
app.use('/init',initRouter)
 app.use('/auth', registrationRouter)
app.use('/auth', loginRouter)
app.use('/orders',orderRouter)
app.use('/products', productsRouter)
app.use('/search', searchRouter) 
app.use('/memberships', membershipsRouter)


const initPromise = (async () => {
  try {
    await db.sequelize.authenticate()
    await db.sequelize.sync({ force: true })
    console.log('Database synced');
    await seedInitialData()
    console.log('Data seeded');
    
    
  } catch (err) {
    console.error('DB setup failed', err);
    throw err;
    
  }
}) ()


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404, "Not Found"));
});
// ==== INSERT THIS DEBUG LOGGER BEFORE YOUR ERROR HANDLER ====
app.use((err, req, res, next) => {
  console.error("===== DEBUG: Unhandled error =====");
  console.error("  Method + URL:", req.method, req.originalUrl);
  console.error("  err.message:", err && err.message);
  console.error("  typeof res:", typeof res, " res:", res);
  console.error("===== END DEBUG =====");
  return next(err);
});
// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  if(res.headersSent) {
    return next(err)
  }

  // render the error page
  res.status(err.status || 500);

  return res.jsend.error({ statuscode: err.status || 500, message: err.message || "Internal server error"})
  
});

module.exports = {app, initPromise};

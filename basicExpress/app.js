var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index.route');
var jsonRouter = require('./routes/json.route');  
var taskRouter = require('./routes/task.route');  

const error = require('./middlewares/error.middleware');  

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


// install middlewares for routes
app.use('/', indexRouter);
app.use('/json', jsonRouter);
app.use('/task', taskRouter);

// in all other cases use error route middleware
app.use(error);

module.exports = app;

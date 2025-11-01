var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

const dbConnection = require('./controllers/db.controller.js');

var indexRouter = require('./routes/index');
var groupsRouter = require('./routes/groups');
var studentsRouter = require('./routes/students');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
//middlewares
var error = require('./middlewares/error.middleware');

app.use('/', indexRouter);
app.use('/groups', groupsRouter);
app.use('/students', studentsRouter);
app.use(error);

module.exports = app;

const express = require('express');
const app = express();
const port = 8000;

// View Engine
app.set('view engine', 'ejs');

// Middleware
app.use(express.urlencoded());
app.use(express.static('public'));

// Dashboard
app.get('/', (req, res) => {
  res.render('dashboard');
});

// UI Elements
app.get('/buttons', (req, res) => {
  res.render('buttons');
});

app.get('/dropdowns', (req, res) => {
  res.render('dropdowns');
});

app.get('/typography', (req, res) => {
  res.render('typography');
});

// Icons
app.get('/font-awesome', (req, res) => {
  res.render('font-awesome');
});

// Forms
app.get('/form-element', (req, res) => {
  res.render('form-element');
});

// Charts
app.get('/chartJS', (req, res) => {
  res.render('chartJS');
});

// Tables
app.get('/basic-table', (req, res) => {
  res.render('basic-table');
});

// User Pages
app.get('/blank-page', (req, res) => {
  res.render('blank-page');
});

app.get('/login', (req, res) => {
  res.render('login');
});

app.get('/register', (req, res) => {
  res.render('register');
});

app.get('/404', (req, res) => {
  res.render('404');
});

app.get('/500', (req, res) => {
  res.render('500');
});

// Documentation
app.get('/documentation', (req, res) => {
  res.render('documentation');
});

// Start Server
app.listen(port, (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Server Running On Port 8000");
  }
});
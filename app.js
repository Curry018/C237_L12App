// Import required modules
const express = require('express');

// Create an Express application
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));

// In-memory data
let expenses = [];
let budget = 0;
let nextId = 1;

// ROUTES

// Home page - show summary
app.get('/', (req, res) => {
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const remaining = budget - totalSpent;
    res.render('index', { budget, totalSpent, remaining });
});

// Set budget
app.post('/set-budget', (req, res) => {
    budget = parseFloat(req.body.budget) || 0;
    res.redirect('/');
});

// View all expenses
app.get('/expenses', (req, res) => {
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    res.render('expenses', { expenses, totalSpent });
});

// Add expense page
app.get('/add', (req, res) => {
    res.render('add');
});

// Handle add expense form
app.post('/add', (req, res) => {
    const expense = {
        id: nextId++,
        name: req.body.name,
        amount: parseFloat(req.body.amount) || 0,
        date: req.body.date
    };
    expenses.push(expense);
    res.redirect('/expenses');
});

// Delete an expense
app.post('/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    expenses = expenses.filter(e => e.id !== id);
    res.redirect('/expenses');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

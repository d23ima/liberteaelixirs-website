const express = require('express');
const expressLayouts = require('express-ejs-layouts'); // Add this line
const path = require('path');
const app = express();

// ... other middleware ...

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use EJS layouts
app.use(expressLayouts);
app.set('layout', 'layout'); // Default layout is 'layout.ejs'

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Make variables available in all views
app.use((req, res, next) => {
    res.locals.currentPath = req.path;
    res.locals.company = {
        name: 'LiberTea Manufacturing PLC',
        email: 'info@libertea.pro.et',
        phone: '+251 967 426 188',
        address: 'Addis Ababa, Ethiopia'
    };
    next();
});

// ... rest of your routes ...
// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'LiberTea Manufacturing PLC | Premium Ethiopian Wellness Elixirs',
        description: 'Exporting premium Ethiopian organic wellness elixirs globally. 100% organic, tax-free exports, EU/US/UAE markets.',
        keywords: 'Ethiopian tea, organic elixirs, wellness products, export from Ethiopia'
    });
});

app.get('/products', (req, res) => {
    res.render('products', {
        title: 'Our Products | LiberTea Manufacturing PLC',
        description: 'Premium Ethiopian wellness elixirs for global markets'
    });
});

app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About LiberTea | Ethiopian Wellness Exporter',
        description: 'Our mission to bring Ethiopian wellness wisdom to the world'
    });
});

app.get('/export', (req, res) => {
    res.render('export', {
        title: 'Export Information | LiberTea Manufacturing PLC',
        description: 'Export guidelines and benefits for international distributors'
    });
});

app.get('/contact', (req, res) => {
    const type = req.query.type || 'general';
    res.render('contact', {
        title: 'Contact Us | LiberTea Manufacturing PLC',
        description: 'Get in touch for B2B inquiries, distributor partnerships, or export information',
        layout: false // Contact page has its own layout in the HTML
    });
});

app.get('/test', (req, res) => {
    res.send('✅ Server is working! All systems operational.');
});
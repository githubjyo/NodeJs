const express = require('express');
const app = express();
const PORT = 3002;

// Set EJS as the templating engine
app.set('view engine', 'ejs');

// Serve static files (like CSS, images, client-side JS)
app.use(express.static('public')); 

// Middleware for handling form data (if you add a contact form later)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public')); // In your Express server file

// --- ROUTES ---

// Home Page
app.get('/', (req, res) => {
    // Pass data to the EJS template
    res.render('index', { 
        title: 'Home | Jyoti Avhad Portfolio', 
        name: 'Jyoti Avhad',
        tagline: 'Full Stack Developer & Designer' 
    });
});

// About Page
app.get('/about', (req, res) => {
    res.render('about', { 
        title: 'About | Jane Doe',
        bio: 'I am a passionate developer with 5 years of experience building modern web applications. My expertise includes Node.js, Express, React, and MongoDB.'
    });
});

// Projects Page
app.get('/project', (req, res) => {
    const project = [
        { name: 'E-commerce Platform', description: 'Built with React and Node.js.', link: '#' },
        { name: 'Blog Engine', description: 'A lightweight CMS using Express and MongoDB.', link: '#' },
        { name: 'Task Tracker App', description: 'A mobile-first task management application.', link: '#' }
    ];
    res.render('project', { 
        title: 'Project | Jyoti Avhad',
        project: project 
    });
});

// Contact Page
app.get('/contact', (req, res) => {
    res.render('contact', { 
        title: 'Contact | Jyoti Avhad',
        email: 'jyoti@gmail.com' 
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).render('404', { title: '404 Not Found' });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
const express = require('express');
const app = express();
const PORT = 3000;

// Configuration (comme dans le TP)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

// Données (comme dans l'atelier)
let tasks = [
    { id: 1, title: 'Apprendre Express', done: false },
    { id: 2, title: 'Créer une application de démonstration', done: false },
];

// ✅ 1. Page d'accueil personnalisée
app.get('/', (req, res) => {
    res.render('index', { user: 'VOTRE NOM' }); // ← Remplacez par votre nom
});

// ✅ 2. Page "About" ajoutée
app.get('/about', (req, res) => {
    res.render('about');
});

// ✅ 4. Page tâches avec compteur
app.get('/tasks', (req, res) => {
    res.render('tasks', { 
        tasks: tasks,
        totalTasks: tasks.length // ← Nombre total de tâches
    });
});

// ✅ 5. Page "Contact" ajoutée
app.get('/contact', (req, res) => {
    res.render('contact');
});

// API comme dans l'atelier
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// ✅ 3. Validation des tâches
app.post('/api/tasks', (req, res) => {
    // Vérification du titre (validation)
    if (!req.body.title || req.body.title.trim() === '') {
        return res.status(400).json({ 
            error: 'Le titre de la tâche est requis' 
        });
    }
    
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title.trim(),
        done: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Démarrage
app.listen(PORT, () => {
    console.log(`✅ Serveur TP6 sur http://localhost:${PORT}`);
});
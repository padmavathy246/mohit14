const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const bcrypt = require('bcrypt');
const fs = require('fs');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(session({
  secret: 'secret123',
  resave: false,
  saveUninitialized: true
}));

// Load users
let users = [];
if (fs.existsSync('users.json')) {
  users = JSON.parse(fs.readFileSync('users.json'));
}

// Load students
let students = [];
if (fs.existsSync('students.json')) {
  students = JSON.parse(fs.readFileSync('students.json'));
}

// Home route
app.get('/', (req, res) => {
  res.redirect('/login.html');
});

// Register
app.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.send("All fields required");
  }

  const hash = await bcrypt.hash(password, 10);

  users.push({ username, password: hash });

  fs.writeFileSync('users.json', JSON.stringify(users));

  res.redirect('/login.html');
});

// Login
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);

  if (!user) return res.send("User not found");

  const match = await bcrypt.compare(password, user.password);

  if (match) {
    req.session.user = user;
    res.redirect('/dashboard.html');
  } else {
    res.send("Wrong password");
  }
});

// Add Student
app.post('/add-student', (req, res) => {
  const { name, age, course } = req.body;

  const newStudent = {
    id: Date.now(),
    name,
    age,
    course
  };

  students.push(newStudent);

  fs.writeFileSync('students.json', JSON.stringify(students));

  res.redirect('/dashboard.html');
});

// Get Students
app.get('/students', (req, res) => {
  res.json(students);
});

// Delete Student
app.get('/delete/:id', (req, res) => {
  students = students.filter(s => s.id != req.params.id);

  fs.writeFileSync('students.json', JSON.stringify(students));

  res.redirect('/dashboard.html');
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running");
});
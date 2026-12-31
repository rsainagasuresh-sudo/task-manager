const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const file = path.join(__dirname, 'tasks.json');

app.use(cors());
app.use(express.json());

let tasks = fs.existsSync(file)
  ? JSON.parse(fs.readFileSync(file, 'utf8'))
  : [];

function saveTasks() {
  fs.writeFileSync(file, JSON.stringify(tasks));
}

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const task = {
    id: Date.now(),
    name: req.body.name,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  res.json(task);
});

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(
    t => t.id === Number(req.params.id)
  );

  if (!task) {
    return res.status(404).send('Task not found');
  }

  Object.assign(task, req.body);
  saveTasks();
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(
    t => t.id !== Number(req.params.id)
  );

  saveTasks();
  res.json({ message: 'Task deleted' });
});
app.use(express.static(
  path.join(__dirname, '../task-manager/dist/task-manager/browser')
));

app.listen(process.env.PORT || 5000, () => {
  console.log('Server running on port 5000');
});
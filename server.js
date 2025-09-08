const express = require('express');
const socket = require('socket.io');

let tasks = [];

const app = express();
app.use((req, res) => {
  res.status(404).send({ message: 'Not found...' });
});

const server = app.listen(process.env.PORT || 8000, () => {
  console.log('Server is running...');
});

const io = socket(server);
io.on('connection', (socket) => {
  socket.emit('updateData', tasks);

  socket.on('addTask', (task) => {
    tasks.push(task);
    socket.broadcast.emit('updateData', tasks); 
  });

  socket.on('removeTask', (id) => {
    const task = tasks.find(t => t.id === id);
    tasks.splice(task, 1);

    socket.broadcast.emit('updateData', tasks);
  });

});
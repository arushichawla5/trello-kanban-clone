const express = require('express');
const cors = require('cors');

const boardRoutes = require('./routes/boardRoutes');
const columnRoutes = require('./routes/columnRoutes');
const taskRoutes = require('./routes/taskRoutes');
const subtaskRoutes = require('./routes/subtaskRoutes'); // ✅ ADD THIS

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/boards', boardRoutes);
app.use('/columns', columnRoutes);
app.use('/tasks', taskRoutes);
app.use('/subtasks', subtaskRoutes); // ✅ ADD THIS

// health check
app.get('/', (req, res) => {
  res.send('Kanban API running');
});

// server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
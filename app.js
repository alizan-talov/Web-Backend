const express = require('express');
const requestLogger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(requestLogger);

app.use('/api/profiles', profileRoutes);

// 404 for unknown routes
app.use((req, res, next) => {
  const err = new Error(`Route ${req.method} ${req.originalUrl} not found`);
  err.status = 404;
  next(err);
});

// 400, 404, 500 error handling middleware
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const response = {
    error: {
      status,
      message: status === 500 ? 'Internal Server Error' : err.message
    }
  };

  if (err.details) {
    response.error.details = err.details;
  }

  if (status === 500) {
    console.error(err);
  }

  res.status(status).json(response);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
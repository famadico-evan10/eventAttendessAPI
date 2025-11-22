const express = require('express');
const cors = require('cors');
const eventAttendeesRoutes = require('./routes/eventAttendeesRoute');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/eventAttendees', eventAttendeesRoutes);





app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
//   console.log(`API URL: http://localhost:${PORT}/api/Resident`);
});
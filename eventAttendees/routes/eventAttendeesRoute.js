const express = require('express');
const router = express.Router();
const eventAttendeesController = require('../controllers/eventAttendeesController');

// GET /api/students - Get all students
router.get('/', eventAttendeesController.getAllEventAttendees);

// GET /api/students/status/:status - Get students by status
router.get('/status/:status', eventAttendeesController.getEventAttendeesByStatus);

// GET /api/students/:id - Get student by ID
router.get('/:id', eventAttendeesController.getEventAttendeesById);

// POST /api/students - Create new student
router.post('/', eventAttendeesController.createEventAttendees);

// PUT /api/students/:id - Update student
router.put('/:id', eventAttendeesController.updateEventAttendees);

// DELETE /api/students/:id - Delete student
router.delete('/:id', eventAttendeesController.deleteEventAttendees);

module.exports = router;
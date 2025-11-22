const eventAttendees = require('../models/eventAttendeesmodel');

const eventAttendeesController = {
  // Get all eventAttendees
  getAllEventAttendees: async (req, res) => {
    try {
      const Attendees = await eventAttendees.getAll();
      res.json({
        success: true,
        data: Attendees
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching event attendees',
        error: error.message
      });
    }
  },

  // Get eventAttendees by ID
  getEventAttendeesById: async (req, res) => {
    try {
      const Attendees = await eventAttendees.getById(req.params.id);
      if (!Attendees) {
        return res.status(404).json({
          success: false,
          message: 'Event attendees not found'
        });
      }
      res.json({
        success: true,
        data: eventAttendees
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching event attendees',
        error: error.message
      });
    }
  },

  // Create new eventAttendess
  createEventAttendees: async (req, res) => {
    try {
      const { attendeeID, eventID, residentID, attendanceStatus } = req.body;

      // Validation
      if (!attendeeID || !eventID || !residentID || !attendanceStatus) {
        return res.status(400).json({
          success: false,
          message: 'All fields (attendeeID, eventID, residentID, attendanceStatus) are required'
        });
      }

      const newEventAttendees = await eventAttendees.create({
        attendeeID,
        eventID,
        residentID,
        attendanceStatus
      });

      res.status(201).json({
        success: true,
        message: 'Event attendees created successfully',
        data: newEventAttendees
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error creating event attendees',
        error: error.message
      });
    }
  },

  // Update eventAttendees
  updateEventAttendees: async (req, res) => {
    try {
      const { attendeeID, eventID, residentID, attendanceStatus } = req.body;
      const eventId = req.params.id;

      // Check if student exists
      const existingEventAttendees = await eventAttendees.getById(attendeesId);
      if (!existingEventAttendees) {
        return res.status(404).json({
          success: false,
          message: 'Event Attendees not found'
        });
      }

      // Validation
      if (!attendeeID || !eventID || !residentID || !attendanceStatus) {
        return res.status(400).json({
          success: false,
          message: 'All fields (attendeeID, eventID, residentID, attendanceStatus) are required'
        });
      }

      await eventAttendees.update(eventId, {
        attendeeID,
        eventID,
        residentID,
        attendanceStatus
      });

      res.json({
        success: true,
        message: 'Event attendees updated successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error updating event attendees',
        error: error.message
      });
    }
  },

  // Delete eventAttendees
  deleteEventAttendees: async (req, res) => {
    try {
      const attendeesId = req.params.id;

      // Check if eventAttendees exists
      const existingEventAttendees = await eventAttendees.getById(attendeesId);
      if (!existingEventAttendees) {
        return res.status(404).json({
          success: false,
          message: 'Event Attendees not found'
        });
      }

      await eventAttendees.delete(attendeesId);

      res.json({
        success: true,
        message: 'Event attendees deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error deleting event attendees',
        error: error.message
      });
    }
  },

  // Get eventAttendees by status
  getEventAttendeesByStatus: async (req, res) => {
    try {
      const { status } = req.params;
      const Attendees = await eventAttendees.getByStatus(status);
      
      res.json({
        success: true,
        data: Attendees
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching event attendees by status',
        error: error.message
      });
    }
  }
};

module.exports = eventAttendeesController;
const db = require('../database');

const eventAttendees = {

  // Get all eventAttendees
  getAll: () => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM tbl_eventattendees', (err, results) => {
        if(err) reject(err);
        resolve(results);
      });
    });
  },

  // Get eventAttendees by ID
  getById: (id) => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM tbl_eventattendees WHERE id = ?', [id], (err, results) => {
        if(err) reject(err);
        resolve(results[0]);
      });
    });
  },

  // Create new eventAttendees
  create: (eventAttendeesData) => {
    return new Promise((resolve, reject) => {
      const { attendeeID, eventID, residentID, attendanceStatus, } = eventAttendeesDataData;
      db.query(
        'INSERT INTO tbl_eventattendees (attendeeID, eventID, residentID, attendanceStatus,) VALUES (?, ?, ?, ?,)',
        [attendeeID, eventID, residentID, attendanceStatus,],
        (err, results) => {
          if (err) reject(err);
          resolve({ id: results.insertId, ...eventAttendeesData });
        }
      );
    });
  },

  //Update eventID
  update: (id, eventAttendeesData) => {
    return new Promise((resolve, reject) => {
      const {attendeeID, eventID, residentID, attendanceStatus,} = eventAttendeesData;
      db.query(
        'UPDATE tbl_eventattendees SET attendeeID = ?, eventID = ?, residentID = ?, attendanceStatus = ?, WHERE id = ?',
        [attendeeID, eventID, residentID, attendanceStatus, id],
        (err, result) => {
          if (err) reject(err);
          resolve(results);
        }
      );
    });
  },
    
  // Delete eventAttendees
  delete: (id) => {
    return new Promise((resolve, reject) => {
      db.query('DELETE FROM tbl_eventattendees WHERE id = ?', [id], (err, results) => {
        if(err) reject(err);
        resolve(results);
      });
    });
  },

  // Get by Status
  getByStatus: (status) => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM tbl_eventattendees WHERE status = ?', [status], (err, results) => {
        if(err) reject(err);
        resolve(results);
      });
    });
  }
};

module.exports = eventAttendees;
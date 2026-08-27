const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const controller = require('../controllers/registrationController');
router.get('/mine', protect, authorize('student'), controller.mine); router.post('/:eventId', protect, authorize('student'), controller.register); router.delete('/:id', protect, authorize('student'), controller.cancel); router.get('/event/:eventId', protect, authorize('admin'), controller.attendees);
module.exports = router;

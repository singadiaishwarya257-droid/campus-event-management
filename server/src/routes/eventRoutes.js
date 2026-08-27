const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const controller = require('../controllers/eventController');
router.get('/', controller.listEvents); router.get('/stats', protect, authorize('admin'), controller.stats); router.get('/:id', controller.getEvent);
router.post('/', protect, authorize('admin'), controller.createEvent); router.put('/:id', protect, authorize('admin'), controller.updateEvent); router.delete('/:id', protect, authorize('admin'), controller.deleteEvent);
module.exports = router;

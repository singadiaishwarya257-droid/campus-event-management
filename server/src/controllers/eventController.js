const Event = require('../models/Event');
const Registration = require('../models/Registration');

async function listEvents(req, res, next) {
  try {
    const query = {};
    if (req.query.search) query.$or = [{ title: new RegExp(req.query.search, 'i') }, { category: new RegExp(req.query.search, 'i') }, { venue: new RegExp(req.query.search, 'i') }];
    if (req.query.category) query.category = req.query.category;
    const events = await Event.find(query).populate('createdBy', 'name').sort({ date: 1 });
    const counts = await Registration.aggregate([{ $match: { status: { $ne: 'cancelled' } } }, { $group: { _id: '$event', count: { $sum: 1 } } }]);
    const countMap = Object.fromEntries(counts.map(item => [item._id.toString(), item.count]));
    res.json(events.map(event => ({ ...event.toObject(), registrationCount: countMap[event._id.toString()] || 0 })));
  } catch (error) { next(error); }
}
async function getEvent(req, res, next) { try { const event = await Event.findById(req.params.id).populate('createdBy', 'name'); if (!event) return res.status(404).json({ message: 'Event not found' }); res.json(event); } catch (error) { next(error); } }
async function createEvent(req, res, next) { try { res.status(201).json(await Event.create({ ...req.body, createdBy: req.user.id })); } catch (error) { next(error); } }
async function updateEvent(req, res, next) { try { const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!event) return res.status(404).json({ message: 'Event not found' }); res.json(event); } catch (error) { next(error); } }
async function deleteEvent(req, res, next) { try { const event = await Event.findByIdAndDelete(req.params.id); if (!event) return res.status(404).json({ message: 'Event not found' }); await Registration.deleteMany({ event: event._id }); res.json({ message: 'Event deleted' }); } catch (error) { next(error); } }
async function stats(req, res, next) { try { const [events, registrations, byCategory] = await Promise.all([Event.countDocuments(), Registration.countDocuments({ status: { $ne: 'cancelled' } }), Event.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }])]); res.json({ events, registrations, categories: byCategory }); } catch (error) { next(error); } }
module.exports = { listEvents, getEvent, createEvent, updateEvent, deleteEvent, stats };

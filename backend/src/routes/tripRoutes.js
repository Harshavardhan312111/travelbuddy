
const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');
const { protect } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  const trips = await Trip.find({ status: 'active' }).populate('creatorId', 'name trustScore verified');
  res.json(trips);
});

router.post('/', protect, async (req, res) => {
  const { destination, startDate, endDate, budget, description, style } = req.body;
  const trip = await Trip.create({
    creatorId: req.user.id,
    destination,
    startDate,
    endDate,
    budget,
    description,
    style,
    attendees: [req.user.id]
  });
  res.status(201).json(trip);
});

router.get('/:id', async (req, res) => {
  const trip = await Trip.findById(req.params.id).populate('creatorId', 'name trustScore verified');
  if (trip) res.json(trip);
  else res.status(404).json({ message: 'Trip not found' });
});

module.exports = router;

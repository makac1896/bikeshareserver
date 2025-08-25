import express from 'express';
import {
  getDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  updateAvailability,
  getAvailableDriversForPackage
} from '../controllers/driverController';

const router = express.Router();

// GET /api/drivers - Get all drivers
router.get('/', getDrivers);

// GET /api/drivers/:id - Get driver by ID
router.get('/:id', getDriverById);

// POST /api/drivers - Create a new driver
router.post('/', createDriver);

// PUT /api/drivers/:id - Update a driver
router.put('/:id', updateDriver);

// PUT /api/drivers/:id/availability - Update driver availability
router.put('/:id/availability', updateAvailability);

// GET /api/drivers/available/:packageId - Get available drivers for a package
router.get('/available/:packageId', getAvailableDriversForPackage);

export default router;

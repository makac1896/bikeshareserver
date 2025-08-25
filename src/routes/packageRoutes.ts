import express from 'express';
import {
  getPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage,
  acceptPackage,
  updateStatus
} from '../controllers/packageController';

const router = express.Router();

// GET /api/packages - Get all packages
router.get('/', getPackages);

// GET /api/packages/:id - Get package by ID
router.get('/:id', getPackageById);

// POST /api/packages - Create a new package
router.post('/', createPackage);

// PUT /api/packages/:id - Update a package
router.put('/:id', updatePackage);

// DELETE /api/packages/:id - Delete a package
router.delete('/:id', deletePackage);

// PUT /api/packages/:id/accept - Accept a package (driver)
router.put('/:id/accept', acceptPackage);

// PUT /api/packages/:id/status - Update package status
router.put('/:id/status', updateStatus);

export default router;

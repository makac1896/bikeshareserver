import { Request, Response } from 'express';
import { Types } from 'mongoose';
import Package from '../models/packageModel';

// Get all packages
export const getPackages = async (req: Request, res: Response): Promise<void> => {
  try {
    const filters: any = {};
    
    // Add filters based on query params
    if (req.query.status) {
      filters.status = req.query.status;
    }
    
    if (req.query.userId) {
      filters.userId = req.query.userId;
    }
    
    if (req.query.driverId) {
      filters.driverId = req.query.driverId;
    }

    const packages = await Package.find(filters)
      .sort({ createdAt: -1 })
      .populate('userId', 'name email')
      .populate('driverId', 'name email vehicleType');
    
    res.json(packages);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get package by ID
export const getPackageById = async (req: Request, res: Response): Promise<void> => {
  try {
    const packageItem = await Package.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('driverId', 'name email vehicleType');
    
    if (!packageItem) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    
    res.json(packageItem);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Create a new package
export const createPackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const newPackage = new Package(req.body);
    const savedPackage = await newPackage.save();
    
    res.status(201).json(savedPackage);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Update a package
export const updatePackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedPackage) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    
    res.json(updatedPackage);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a package
export const deletePackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const deletedPackage = await Package.findByIdAndDelete(req.params.id);
    
    if (!deletedPackage) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    
    res.json({ message: 'Package deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Accept a package (driver)
export const acceptPackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { driverId } = req.body;
    
    if (!driverId) {
      res.status(400).json({ error: 'Driver ID is required' });
      return;
    }
    
    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'accepted',
        driverId
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedPackage) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    
    res.json(updatedPackage);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Update package status
export const updateStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    
    if (!status) {
      res.status(400).json({ error: 'Status is required' });
      return;
    }
    
    const updatedPackage = await Package.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!updatedPackage) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    
    res.json(updatedPackage);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

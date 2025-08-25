import { Request, Response } from 'express';
import { Driver } from '../models/userModel';
import Package from '../models/packageModel';

// Get all drivers
export const getDrivers = async (req: Request, res: Response): Promise<void> => {
  try {
    const filters: any = { role: 'driver' };
    
    // Add filters based on query params
    if (req.query.isAvailable) {
      filters.isAvailable = req.query.isAvailable === 'true';
    }
    
    if (req.query.vehicleType) {
      filters.vehicleType = req.query.vehicleType;
    }
    
    if (req.query.vehicleCapacity) {
      filters.vehicleCapacity = req.query.vehicleCapacity;
    }

    // Add location-based filtering if coordinates are provided
    if (req.query.lat && req.query.lng && req.query.maxDistance) {
      // This would require adding geolocation to the driver model
      // For now, just commenting it out as a future enhancement
      /*
      filters.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(req.query.lng as string), parseFloat(req.query.lat as string)]
          },
          $maxDistance: parseInt(req.query.maxDistance as string, 10) * 1000 // Convert km to meters
        }
      };
      */
    }

    const drivers = await Driver.find(filters);
    res.json(drivers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get driver by ID
export const getDriverById = async (req: Request, res: Response): Promise<void> => {
  try {
    const driver = await Driver.findById(req.params.id);
    
    if (!driver) {
      res.status(404).json({ error: 'Driver not found' });
      return;
    }
    
    res.json(driver);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Create a new driver
export const createDriver = async (req: Request, res: Response): Promise<void> => {
  try {
    // Make sure role is set to driver
    const driverData = {
      ...req.body,
      role: 'driver'
    };
    
    const newDriver = new Driver(driverData);
    const savedDriver = await newDriver.save();
    
    res.status(201).json(savedDriver);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Update a driver
export const updateDriver = async (req: Request, res: Response): Promise<void> => {
  try {
    const updatedDriver = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedDriver) {
      res.status(404).json({ error: 'Driver not found' });
      return;
    }
    
    res.json(updatedDriver);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Update driver availability
export const updateAvailability = async (req: Request, res: Response): Promise<void> => {
  try {
    const { isAvailable } = req.body;
    
    if (isAvailable === undefined) {
      res.status(400).json({ error: 'isAvailable status is required' });
      return;
    }
    
    const updatedDriver = await Driver.findByIdAndUpdate(
      req.params.id,
      { isAvailable },
      { new: true, runValidators: true }
    );
    
    if (!updatedDriver) {
      res.status(404).json({ error: 'Driver not found' });
      return;
    }
    
    res.json(updatedDriver);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

// Get available drivers for a package
export const getAvailableDriversForPackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { packageId } = req.params;
    
    if (!packageId) {
      res.status(400).json({ error: 'Package ID is required' });
      return;
    }
    
    // Get the package details to match driver requirements
    const packageItem = await Package.findById(packageId);
    
    if (!packageItem) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    
    // Find drivers that match the package requirements
    const drivers = await Driver.find({
      role: 'driver',
      isAvailable: true,
      // Match package size to vehicle capacity
      vehicleCapacity: packageItem.packageSize,
      // Ensure the driver can handle the weight
      vehicleWeightCapacity: { $gte: packageItem.packageWeight }
    });
    
    res.json(drivers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

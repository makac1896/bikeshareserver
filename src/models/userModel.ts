import mongoose, { Model } from 'mongoose';
import { IUser, IDriver } from '../types';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  role: {
    type: String,
    enum: ['user', 'driver'],
    default: 'user'
  },
  // If we want to add password authentication later
  password: {
    type: String,
    select: false
  }
}, {
  timestamps: true,
  discriminatorKey: 'role'
});

const User = mongoose.model<IUser>('User', userSchema);

// Driver schema extends User schema
const driverSchema = new mongoose.Schema({
  isAvailable: {
    type: Boolean,
    default: false
  },
  vehicleType: {
    type: String,
    enum: ['motorbike', 'car', 'kombi', 'truck'],
    default: 'car'
  },
  vehicleCapacity: {
    type: String,
    enum: ['small', 'medium', 'large', 'bulk', 'palletized'],
    default: 'medium'
  },
  vehicleWeightCapacity: {
    type: Number,
    default: 100 // Weight capacity in kg
  },
  vehicleMake: String,
  vehicleModel: String,
  vehicleYear: Number,
  vehicleColor: String,
  licensePlate: String,
  licenseNumber: String,
  licenseVerified: {
    type: Boolean,
    default: false
  },
  identificationDocument: String
});

// Create the Driver model using the discriminator
const Driver = User.discriminator<IDriver>('driver', driverSchema);

// Export both models
export { User, Driver };

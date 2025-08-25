import { Document, Types } from 'mongoose';

// Base user interface
export interface IUser extends Document {
  name: string;
  email: string;
  role: 'user' | 'driver';
  password?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Driver specific properties
export interface IDriver extends IUser {
  isAvailable: boolean;
  vehicleType: 'motorbike' | 'car' | 'kombi' | 'truck';
  vehicleCapacity: 'small' | 'medium' | 'large' | 'bulk' | 'palletized';
  vehicleWeightCapacity: number;
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleYear?: number;
  vehicleColor?: string;
  licensePlate?: string;
  licenseNumber?: string;
  licenseVerified: boolean;
  identificationDocument?: string;
}

// Package interface
export interface IPackage extends Document {
  title: string;
  description: string;
  status: 'pending' | 'accepted' | 'in-transit' | 'delivered' | 'cancelled';
  pickup: string;
  dropoff: string;
  price: number;
  packageSize: 'small' | 'medium' | 'large' | 'bulk' | 'palletized';
  packageWeight: number;
  estimatedTime?: string;
  userId: Types.ObjectId | IUser;
  driverId?: Types.ObjectId | IDriver;
  createdAt: Date;
  updatedAt: Date;
  createdAtFormatted: string; // Virtual
}

// Request with user attached from auth middleware
export interface RequestWithUser extends Express.Request {
  user?: IUser;
}

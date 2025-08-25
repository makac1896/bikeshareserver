import mongoose from 'mongoose';
import { IPackage } from '../types';

const packageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'in-transit', 'delivered', 'cancelled'],
    default: 'pending'
  },
  pickup: {
    type: String,
    required: true,
    trim: true
  },
  dropoff: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  packageSize: {
    type: String,
    enum: ['small', 'medium', 'large', 'bulk', 'palletized'],
    default: 'medium'
  },
  packageWeight: {
    type: Number,
    default: 1 // Weight in kg
  },
  estimatedTime: {
    type: String,
    trim: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  driverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Add virtual for createdAt in readable format
packageSchema.virtual('createdAtFormatted').get(function(this: IPackage) {
  // Format the createdAt date as "X time ago"
  const now = new Date();
  const createdAt = this.createdAt;
  const diffInSeconds = Math.floor((now.getTime() - createdAt.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} min ago`;
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hours ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} days ago`;
});

const Package = mongoose.model<IPackage>('Package', packageSchema);

export default Package;

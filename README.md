# Bike-Share API

A lightweight TypeScript-based API server for the Bike-Share delivery application.

## Setup

1. Install dependencies:

```
npm run setup
```

2. Create a `.env` file with the following variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bike-share
NODE_ENV=development
```

3. Start the development server:

```
npm run dev
```

4. For production, build and run:

```
npm run build
npm start
```

## API Endpoints

### Packages

- `GET /api/packages` - Get all packages
- `GET /api/packages/:id` - Get a package by ID
- `POST /api/packages` - Create a new package
- `PUT /api/packages/:id` - Update a package
- `DELETE /api/packages/:id` - Delete a package
- `PUT /api/packages/:id/accept` - Accept a package (driver)
- `PUT /api/packages/:id/status` - Update package status

### Users

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get a user by ID
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user

### Drivers

- `GET /api/drivers` - Get all drivers
- `GET /api/drivers/:id` - Get a driver by ID
- `POST /api/drivers` - Create a new driver
- `PUT /api/drivers/:id` - Update a driver
- `GET /api/drivers/:id/available-packages` - Get available packages for a driver
- `GET /api/drivers/:id/packages` - Get a driver's current packages
- `PUT /api/drivers/:id/toggle-availability` - Toggle driver availability

## Models

### Package

- `title` - Title of the package
- `description` - Description of the package
- `status` - Status of the package (pending, accepted, in-transit, delivered, cancelled)
- `pickup` - Pickup location
- `dropoff` - Dropoff location
- `price` - Price for delivery
- `packageSize` - Size of the package (small, medium, large, bulk, palletized)
- `packageWeight` - Weight of the package in kg
- `estimatedTime` - Estimated delivery time
- `userId` - ID of the user who created the package
- `driverId` - ID of the driver assigned to the package

### User

- `name` - Name of the user
- `email` - Email of the user
- `role` - Role of the user (user, driver)

### Driver (extends User)

- `isAvailable` - Whether the driver is available for deliveries
- `vehicleType` - Type of vehicle (motorbike, car, kombi, truck)
- `vehicleCapacity` - Capacity of the vehicle (small, medium, large, bulk, palletized)
- `vehicleWeightCapacity` - Weight capacity of the vehicle in kg
- `vehicleMake` - Make of the vehicle
- `vehicleModel` - Model of the vehicle
- `vehicleYear` - Year of the vehicle
- `vehicleColor` - Color of the vehicle
- `licensePlate` - License plate of the vehicle
- `licenseNumber` - Driver's license number
- `licenseVerified` - Whether the driver's license has been verified
- `identificationDocument` - Path or ID of the driver's identification document

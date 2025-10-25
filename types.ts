
export interface Rider {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  profilePictureUrl?: string;
  vehicle: Vehicle;
  wallet: Wallet;
}

export interface Vehicle {
  model: string;
  plateNumber: string;
}

export interface Wallet {
  balance: number;
  pendingCommissions: number;
  lifetimeEarnings: number;
}

export interface Transaction {
  id: string;
  type: 'TopUp' | 'Commission';
  amount: number;
  date: string;
  newBalance: number;
}

export enum DeliveryStatus {
  AVAILABLE = 'Available',
  ACCEPTED = 'Accepted',
  PICKUP = 'Going to Pickup',
  IN_TRANSIT = 'In Transit',
  AT_DROPOFF = 'At Dropoff',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface Coordinates {
    lat: number;
    lng: number;
}

export interface DeliveryJob {
  id: string;
  merchantName: string;
  merchantLogoUrl: string;
  pickupAddress: string;
  dropoffAddress: string;
  recipientName: string;
  recipientPhone: string;
  packageDescription: string;
  deliveryFee: number;
  distanceKm: number;
  estimatedTimeMins: number;
  status: DeliveryStatus;
  otp: string;
  riderId?: string;
  coordinates: {
      pickup: Coordinates;
      dropoff: Coordinates;
  }
}

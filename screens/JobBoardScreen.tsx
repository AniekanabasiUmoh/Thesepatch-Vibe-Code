
import React, { useState, useEffect } from 'react';
import { DeliveryJob, Rider, DeliveryStatus, Coordinates } from '../types';
import JobCard from '../components/JobCard';
import { MenuIcon, NotificationIcon, MapPinIcon } from '../components/icons';

// Mock Data
const mockJobs: DeliveryJob[] = [
  { id: 'job1', merchantName: 'Illusion Services', merchantLogoUrl: 'https://picsum.photos/seed/illusion/100', pickupAddress: '8 miles, Calabar', dropoffAddress: 'H-Medix City Centre', recipientName: 'John Doe', recipientPhone: '08012345678', packageDescription: 'Medium (2kg - 10kg)', deliveryFee: 2000, distanceKm: 4.2, estimatedTimeMins: 10, status: DeliveryStatus.AVAILABLE, otp: '1234', coordinates: { pickup: { lat: 4.97, lng: 8.35 }, dropoff: { lat: 4.95, lng: 8.32 } } },
  { id: 'job2', merchantName: 'Chicken Republic', merchantLogoUrl: 'https://picsum.photos/seed/chicken/100', pickupAddress: 'Marian Road, Calabar', dropoffAddress: 'UNICAL Gate', recipientName: 'Jane Smith', recipientPhone: '08087654321', packageDescription: 'Food Pack', deliveryFee: 1500, distanceKm: 3.1, estimatedTimeMins: 8, status: DeliveryStatus.AVAILABLE, otp: '5678', coordinates: { pickup: { lat: 4.98, lng: 8.33 }, dropoff: { lat: 4.96, lng: 8.34 } } },
  { id: 'job3', merchantName: 'SPAR', merchantLogoUrl: 'https://picsum.photos/seed/spar/100', pickupAddress: 'Calabar Mall', dropoffAddress: 'State Housing Estate', recipientName: 'Peter Jones', recipientPhone: '09011223344', packageDescription: 'Groceries Bag', deliveryFee: 2500, distanceKm: 6.5, estimatedTimeMins: 15, status: DeliveryStatus.AVAILABLE, otp: '9101', coordinates: { pickup: { lat: 4.94, lng: 8.31 }, dropoff: { lat: 4.99, lng: 8.36 } } },
];

interface JobBoardScreenProps {
  rider: Rider;
  onAcceptJob: (job: DeliveryJob) => void;
  onViewWallet: () => void;
}

const JobBoardScreen: React.FC<JobBoardScreenProps> = ({ rider, onAcceptJob, onViewWallet }) => {
  const [jobs, setJobs] = useState<DeliveryJob[]>([]);
  const [showCommissionWarning, setShowCommissionWarning] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [viewMode, setViewMode] = useState<'LIST' | 'MAP'>('LIST');

  useEffect(() => {
    setJobs(mockJobs);
    if (rider.wallet.pendingCommissions > 2500) {
      setShowCommissionWarning(true);
    }
  }, [rider.wallet.pendingCommissions]);

  const JobPin: React.FC<{ job: DeliveryJob, index: number }> = ({ job, index }) => {
      // Very rough positioning based on coordinates for simulation purposes
      const top = `${(4.99 - job.coordinates.pickup.lat) * 2000}%`;
      const left = `${(job.coordinates.pickup.lng - 8.31) * 2000}%`;
      return (
          <div className="absolute" style={{ top, left, transform: 'translate(-50%, -100%)' }}>
              <div className="bg-[#00C569] text-white font-bold text-xs px-2 py-1 rounded-full shadow-lg">
                  ₦{job.deliveryFee.toLocaleString()}
              </div>
              <MapPinIcon className="w-8 h-8 text-red-500 -mt-1 mx-auto"/>
          </div>
      );
  }

  return (
    <div className="w-full h-full bg-gray-50 flex flex-col">
      <header className="bg-white sticky top-0 z-10 p-4 pb-3 flex justify-between items-center border-b border-gray-200">
        <button className="text-gray-600"><MenuIcon className="w-7 h-7"/></button>
        <div className="flex items-center">
            <p className={`mr-2 font-semibold ${isOnline ? 'text-green-600' : 'text-gray-500'}`}>{isOnline ? 'You are Online' : 'You are Offline'}</p>
            <label htmlFor="online-toggle" className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id="online-toggle" className="sr-only peer" checked={isOnline} onChange={() => setIsOnline(!isOnline)} />
                <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#00C569]"></div>
            </label>
        </div>
        <button className="text-gray-600"><NotificationIcon className="w-7 h-7"/></button>
      </header>

      <div className="p-4">
        {showCommissionWarning && (
            <div className="bg-red-100 border border-red-200 text-red-800 px-4 py-3 rounded-xl mb-4" role="alert">
            <p className="font-bold text-sm">Outstanding Commission</p>
            <p className="text-xs">
                Your account is on hold. <button onClick={onViewWallet} className="underline font-semibold">Settle your commission</button> to get new requests.
            </p>
            </div>
        )}

        <div className="flex items-center justify-center bg-gray-200 rounded-full p-1 w-48 mx-auto mb-4">
            <button onClick={() => setViewMode('LIST')} className={`px-4 py-1.5 text-sm font-semibold rounded-full w-full ${viewMode === 'LIST' ? 'bg-white shadow' : 'text-gray-600'}`}>List</button>
            <button onClick={() => setViewMode('MAP')} className={`px-4 py-1.5 text-sm font-semibold rounded-full w-full ${viewMode === 'MAP' ? 'bg-white shadow' : 'text-gray-600'}`}>Map</button>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto px-4">
        {viewMode === 'LIST' && (
            <>
                {jobs.length > 0 && isOnline ? (
                jobs.map(job => (
                    <JobCard key={job.id} job={job} onAccept={onAcceptJob} />
                ))
                ) : (
                <div className="text-center py-16">
                    <p className="text-gray-500 font-medium">{isOnline ? "Searching for jobs near you..." : "You are offline."}</p>
                    <p className="text-gray-400 text-sm">{isOnline ? "We'll notify you when a new job is available." : "Go online to see available jobs."}</p>
                </div>
                )}
            </>
        )}

        {viewMode === 'MAP' && (
            <div className="h-full w-full bg-gray-300 rounded-2xl overflow-hidden relative">
                 <img src="https://i.imgur.com/8O8Jq2U.png" alt="Map of Calabar" className="w-full h-full object-cover"/>
                 {isOnline && jobs.map((job, index) => <JobPin key={job.id} job={job} index={index}/>)}
            </div>
        )}
      </div>
    </div>
  );
};

export default JobBoardScreen;

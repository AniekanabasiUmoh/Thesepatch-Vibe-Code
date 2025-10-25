
import React from 'react';
import { DeliveryJob } from '../types';
import { PackageIcon } from './icons';

interface JobCardProps {
  job: DeliveryJob;
  onAccept: (job: DeliveryJob) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onAccept }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 mb-4 border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <img src={job.merchantLogoUrl} alt={job.merchantName} className="w-10 h-10 rounded-full mr-3" />
          <div>
            <h3 className="font-bold text-base text-gray-900">{job.merchantName}</h3>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xl font-extrabold text-gray-900">₦{job.deliveryFee.toLocaleString()}</p>
          <p className="text-xs text-gray-500">{job.distanceKm}km • {job.estimatedTimeMins}mins</p>
        </div>
      </div>
      
      <div className="space-y-2 mb-5">
        <div className="flex items-start">
            <div className="w-3 h-3 rounded-full bg-blue-500 mt-1 mr-3 flex-shrink-0"></div>
            <p className="font-medium text-sm text-gray-700">{job.pickupAddress}</p>
        </div>
        <div className="border-l-2 border-dotted border-gray-300 h-4 ml-[5px]"></div>
        <div className="flex items-start">
            <div className="w-3 h-3 rounded-full bg-green-500 mt-1 mr-3 flex-shrink-0"></div>
            <p className="font-medium text-sm text-gray-700">{job.dropoffAddress}</p>
        </div>
      </div>

      <button
        onClick={() => onAccept(job)}
        className="w-full bg-[#00C569] text-white font-bold py-3.5 rounded-xl hover:bg-green-600 transition-all text-base"
      >
        Accept Ride
      </button>
    </div>
  );
};

export default JobCard;

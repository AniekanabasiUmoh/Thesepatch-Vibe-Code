
import React, { useState, useEffect } from 'react';
import { DeliveryJob, DeliveryStatus } from '../types';
import { getRouteInsights } from '../services/geminiService';
import OtpInput from '../components/OtpInput';
import { PackageIcon, NavigationIcon } from '../components/icons';

interface ActiveDeliveryScreenProps {
  job: DeliveryJob;
  onComplete: (job: DeliveryJob) => void;
}

const ActiveDeliveryScreen: React.FC<ActiveDeliveryScreenProps> = ({ job, onComplete }) => {
  const [currentStatus, setCurrentStatus] = useState<DeliveryStatus>(job.status);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [routeInsights, setRouteInsights] = useState<string>('');
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);

  useEffect(() => {
    setCurrentStatus(job.status);
    if(job.status === DeliveryStatus.ACCEPTED){
        // Pre-fetch insights on load
        fetchRouteInsights();
    }
  }, [job]);

  const fetchRouteInsights = async () => {
    setIsLoadingInsights(true);
    const insights = await getRouteInsights(job.pickupAddress, job.dropoffAddress);
    setRouteInsights(insights);
    setIsLoadingInsights(false);
  };

  const handleStatusUpdate = () => {
    switch (currentStatus) {
      case DeliveryStatus.ACCEPTED:
        setCurrentStatus(DeliveryStatus.PICKUP);
        break;
      case DeliveryStatus.PICKUP:
        setCurrentStatus(DeliveryStatus.IN_TRANSIT);
        break;
      case DeliveryStatus.IN_TRANSIT:
        setCurrentStatus(DeliveryStatus.AT_DROPOFF);
        setShowOtpModal(true);
        break;
      default:
        break;
    }
  };

  const handleOtpSubmit = (otp: string) => {
    if (otp === job.otp) {
        setOtpError('');
        setShowOtpModal(false);
        onComplete(job);
    } else {
        setOtpError('Incorrect code. Please ask the recipient again.');
    }
  };
  
  const ProgressStep = ({ stage, title, location, isCurrent, isCompleted }: { stage: string, title: string, location: string, isCurrent: boolean, isCompleted: boolean }) => (
      <div className="flex items-start">
          <div className="flex flex-col items-center mr-4">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isCurrent || isCompleted ? 'bg-[#00C569]' : 'bg-gray-300'}`}>
                {isCompleted ? <span className="text-white">✓</span> : <span className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-white' : 'bg-gray-400'}`}></span>}
              </div>
              {stage !== 'dropoff' && <div className={`w-0.5 h-12 mt-1 ${isCompleted ? 'bg-[#00C569]' : 'bg-gray-300'}`}></div>}
          </div>
          <div>
              <p className={`font-bold ${isCurrent ? 'text-gray-900' : 'text-gray-500'}`}>{title}</p>
              <p className="text-sm text-gray-600">{location}</p>
          </div>
      </div>
  );

  return (
    <div className="w-full h-full flex flex-col bg-gray-800">
      <div className="flex-grow bg-gray-400 relative">
        <img src="https://i.imgur.com/8O8Jq2U.png" alt="Map" className="w-full h-full object-cover opacity-70"/>
        <div className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg">
            <NavigationIcon className="w-6 h-6 text-blue-600" />
        </div>
      </div>
      
      <div className="bg-white rounded-t-3xl p-5 -mt-8 relative z-10 flex-shrink-0">
        <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div>
                <p className="text-gray-500 text-sm">Delivery for</p>
                <h3 className="font-bold text-lg text-gray-900">{job.merchantName}</h3>
            </div>
             <div className="text-right">
                <p className="text-gray-500 text-sm">Earnings</p>
                <p className="text-2xl font-extrabold text-[#00C569]">₦{job.deliveryFee.toLocaleString()}</p>
            </div>
        </div>
        
        <div className="py-5">
            <ProgressStep stage="pickup" title="Pick up from" location={job.pickupAddress} isCurrent={currentStatus === DeliveryStatus.PICKUP || currentStatus === DeliveryStatus.ACCEPTED} isCompleted={currentStatus !== DeliveryStatus.PICKUP && currentStatus !== DeliveryStatus.ACCEPTED} />
            <ProgressStep stage="dropoff" title="Drop off at" location={job.dropoffAddress} isCurrent={currentStatus === DeliveryStatus.IN_TRANSIT || currentStatus === DeliveryStatus.AT_DROPOFF} isCompleted={currentStatus === DeliveryStatus.COMPLETED} />
        </div>

        {routeInsights && (
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl mb-4">
                <h4 className="font-bold text-blue-800 mb-1 text-sm">Gemini Route Insights</h4>
                <div className="text-xs text-blue-700 whitespace-pre-wrap">{routeInsights}</div>
            </div>
        )}

        {currentStatus === DeliveryStatus.ACCEPTED && 
            <button onClick={handleStatusUpdate} className="w-full bg-[#1E1E1E] text-white font-bold py-4 rounded-xl" disabled={isLoadingInsights}>{isLoadingInsights ? 'Analyzing Route...' : 'Start Ride'}</button>}
        {currentStatus === DeliveryStatus.PICKUP && 
            <button onClick={handleStatusUpdate} className="w-full bg-[#1E1E1E] text-white font-bold py-4 rounded-xl">Confirm Package Pickup</button>}
        {currentStatus === DeliveryStatus.IN_TRANSIT && 
            <button onClick={handleStatusUpdate} className="w-full bg-[#1E1E1E] text-white font-bold py-4 rounded-xl">Arrived at Dropoff</button>}
        {currentStatus === DeliveryStatus.AT_DROPOFF &&
             <button onClick={() => setShowOtpModal(true)} className="w-full bg-[#00C569] text-white font-bold py-4 rounded-xl">Verify & Complete</button>
        }
      </div>

      {showOtpModal && (
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-end justify-center z-20 transition-opacity">
            <div className="bg-white w-full rounded-t-3xl p-6 transform transition-transform">
                <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="text-2xl font-bold text-center">Confirm Delivery</h3>
                <p className="text-gray-600 mb-6 text-center">Enter the 4-digit OTP from the recipient to complete the delivery.</p>
                <OtpInput length={4} onComplete={handleOtpSubmit} />
                {otpError && <p className="text-red-500 text-sm mt-4 text-center">{otpError}</p>}
                <button onClick={() => handleOtpSubmit("0000")} className="w-full mt-6 bg-[#00C569] text-white font-bold py-4 rounded-xl">Confirm Code</button>
                <button onClick={() => setShowOtpModal(false)} className="w-full mt-3 bg-gray-200 text-gray-700 font-bold py-4 rounded-xl">Cancel</button>
            </div>
        </div>
      )}
    </div>
  );
};

export default ActiveDeliveryScreen;


import React from 'react';
import { DeliveryJob, Rider } from '../types';
import { CheckCircleIcon } from '../components/icons';

interface DeliveryCompleteScreenProps {
  job: DeliveryJob;
  rider: Rider;
  onFindNewDelivery: () => void;
}

const DeliveryCompleteScreen: React.FC<DeliveryCompleteScreenProps> = ({ job, rider, onFindNewDelivery }) => {
  const commissionRate = 0.15; // 15%
  const commission = job.deliveryFee * commissionRate;
  const earnings = job.deliveryFee;

  return (
    <div className="w-full h-full bg-[#00C569] flex flex-col items-center justify-between p-6 text-white">
      <div className="w-full max-w-sm text-center pt-16">
        <CheckCircleIcon className="w-24 h-24 text-white mx-auto mb-6"/>

        <h1 className="text-3xl font-bold">Delivery Completed!</h1>
        <p className="text-lg opacity-90 mt-2">You're doing a great job.</p>
        
        <div className="bg-white/20 backdrop-blur-lg rounded-xl p-6 mt-12 text-left">
          <p className="text-center text-white/80 text-sm mb-1">You've Earned</p>
          <p className="text-center text-5xl font-extrabold text-white mb-6">₦{earnings.toLocaleString()}</p>
          
          <div className="space-y-3 opacity-90">
            <div className="flex justify-between">
              <span>Delivery Fee:</span>
              <span className="font-medium">₦{earnings.toLocaleString()}</span>
            </div>
             <div className="flex justify-between">
              <span>Thesepath Fee (15%):</span>
              <span className="font-medium">- ₦{commission.toLocaleString()}</span>
            </div>
            <div className="w-full h-px bg-white/20 my-2"></div>
            <div className="flex justify-between font-bold text-lg">
              <span>Added to your balance:</span>
              <span>₦{(earnings - commission).toLocaleString()}</span>
            </div>
          </div>
        </div>
        
      </div>

      <button
        onClick={onFindNewDelivery}
        className="w-full max-w-sm bg-white text-[#1E1E1E] font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors mt-6"
      >
        Find Another Delivery
      </button>
    </div>
  );
};

export default DeliveryCompleteScreen;

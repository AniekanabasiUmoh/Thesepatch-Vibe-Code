
import React, { useState, useCallback, useEffect } from 'react';
import { Rider, DeliveryJob, DeliveryStatus } from './types';
import JobBoardScreen from './screens/JobBoardScreen';
import ActiveDeliveryScreen from './screens/ActiveDeliveryScreen';
import DeliveryCompleteScreen from './screens/DeliveryCompleteScreen';
import WalletScreen from './screens/WalletScreen';
import { HomeIcon, WalletIcon, ProfileIcon } from './components/icons';

// Mock Rider Data
const initialRider: Rider = {
  id: 'rider123',
  fullName: 'Alex Puth',
  email: 'alex.puth@example.com',
  phone: '+2348012345678',
  status: 'Approved',
  profilePictureUrl: 'https://i.pravatar.cc/150?u=alexputh',
  vehicle: {
    model: 'Bajaj Boxer 150',
    plateNumber: 'KJA-123-AB',
  },
  wallet: {
    balance: 25670,
    pendingCommissions: 2800,
    lifetimeEarnings: 1845490,
  },
};

type Screen = 'JOB_BOARD' | 'ACTIVE_DELIVERY' | 'DELIVERY_COMPLETE' | 'WALLET' | 'PROFILE';

const App: React.FC = () => {
  const [rider, setRider] = useState<Rider>(initialRider);
  const [currentScreen, setCurrentScreen] = useState<Screen>('JOB_BOARD');
  const [activeJob, setActiveJob] = useState<DeliveryJob | null>(null);

  const handleAcceptJob = useCallback((job: DeliveryJob) => {
    const updatedJob = { ...job, status: DeliveryStatus.ACCEPTED, riderId: rider.id };
    setActiveJob(updatedJob);
    setCurrentScreen('ACTIVE_DELIVERY');
  }, [rider.id]);

  const handleDeliveryComplete = useCallback((completedJob: DeliveryJob) => {
    const commission = completedJob.deliveryFee * 0.15;
    const earnings = completedJob.deliveryFee;
    const netEarnings = earnings - commission;

    setRider(prevRider => ({
      ...prevRider,
      wallet: {
        ...prevRider.wallet,
        balance: prevRider.wallet.balance + netEarnings,
        pendingCommissions: prevRider.wallet.pendingCommissions + commission, // This might need adjustment based on real logic
        lifetimeEarnings: prevRider.wallet.lifetimeEarnings + earnings,
      },
    }));
    
    setActiveJob({...completedJob, status: DeliveryStatus.COMPLETED });
    setCurrentScreen('DELIVERY_COMPLETE');
  }, []);

  const handleFindNewDelivery = useCallback(() => {
    setActiveJob(null);
    setCurrentScreen('JOB_BOARD');
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'JOB_BOARD':
        return <JobBoardScreen rider={rider} onAcceptJob={handleAcceptJob} onViewWallet={() => setCurrentScreen('WALLET')} />;
      case 'ACTIVE_DELIVERY':
        if (activeJob) {
          return <ActiveDeliveryScreen job={activeJob} onComplete={handleDeliveryComplete} />;
        }
        return null; // Should not happen in normal flow
      case 'DELIVERY_COMPLETE':
        if (activeJob) {
          return <DeliveryCompleteScreen job={activeJob} rider={rider} onFindNewDelivery={handleFindNewDelivery} />;
        }
        return null; // Should not happen in normal flow
      case 'WALLET':
          return <WalletScreen rider={rider} onBack={() => setCurrentScreen('JOB_BOARD')} onAddFunds={() => alert("Add Funds flow starts here")} />;
      case 'PROFILE':
          return <div className="p-4"><h1 className="text-xl font-bold">Profile Screen</h1><p>Profile details would be here.</p></div>
      default:
        return <JobBoardScreen rider={rider} onAcceptJob={handleAcceptJob} onViewWallet={() => setCurrentScreen('WALLET')}/>;
    }
  };
  
  const isNavVisible = currentScreen === 'JOB_BOARD' || currentScreen === 'WALLET' || currentScreen === 'PROFILE';

  return (
    <div className="h-screen w-screen bg-gray-200 flex items-center justify-center font-sans">
        <div className="relative w-full max-w-sm h-full bg-white shadow-2xl flex flex-col overflow-hidden">
            <main className="flex-grow overflow-y-auto">
                {renderScreen()}
            </main>
            {isNavVisible && (
                <nav className="flex-shrink-0 bg-white border-t border-gray-100 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
                    <div className="flex justify-around items-center h-20">
                        <button onClick={() => setCurrentScreen('JOB_BOARD')} className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${currentScreen === 'JOB_BOARD' ? 'text-[#00C569]' : 'text-gray-400 hover:text-gray-600'}`}>
                            <HomeIcon className="w-7 h-7 mb-1"/>
                            <span className="text-xs font-semibold">Home</span>
                        </button>
                        <button onClick={() => setCurrentScreen('WALLET')} className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${currentScreen === 'WALLET' ? 'text-[#00C569]' : 'text-gray-400 hover:text-gray-600'}`}>
                            <WalletIcon className="w-7 h-7 mb-1"/>
                            <span className="text-xs font-semibold">Wallet</span>
                        </button>
                        <button onClick={() => setCurrentScreen('PROFILE')} className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${currentScreen === 'PROFILE' ? 'text-[#00C569]' : 'text-gray-400 hover:text-gray-600'}`}>
                            <ProfileIcon className="w-7 h-7 mb-1"/>
                            <span className="text-xs font-semibold">Profile</span>
                        </button>
                    </div>
                </nav>
            )}
        </div>
    </div>
  );
};

export default App;

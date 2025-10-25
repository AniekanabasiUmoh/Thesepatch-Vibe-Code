
import React, { useState } from 'react';
import { Rider, Transaction } from '../types';
import { BackArrowIcon, CashIcon } from '../components/icons';

const mockTransactions: Transaction[] = [
    { id: 't1', type: 'TopUp', amount: 21200, date: 'Feb 20, 2025 · 09:20am', newBalance: 24880},
    { id: 't2', type: 'Commission', amount: 2900, date: 'Feb 20, 2025 · 09:20am', newBalance: 3680},
    { id: 't3', type: 'Commission', amount: 2900, date: 'Feb 20, 2025 · 09:20am', newBalance: 3680},
    { id: 't4', type: 'TopUp', amount: 21200, date: 'Feb 20, 2025 · 09:20am', newBalance: 24880},
];

interface WalletScreenProps {
  rider: Rider;
  onBack: () => void;
  onAddFunds: () => void;
}

const WalletScreen: React.FC<WalletScreenProps> = ({ rider, onBack, onAddFunds }) => {
  const [showBalance, setShowBalance] = useState(true);
  const toggleBalanceVisibility = () => setShowBalance(!showBalance);

  return (
    <div className="w-full h-full bg-white flex flex-col">
      <header className="p-4 flex items-center">
        {/* The back button is handled by the main App component's navigation */}
        <h1 className="text-2xl font-bold text-gray-900 mx-auto">My Wallet</h1>
      </header>

      <main className="flex-grow p-4 overflow-y-auto">
        <div className="bg-[#00C569] text-white rounded-2xl shadow-lg p-6 mb-6">
            <p className="text-sm opacity-80">Available Balance</p>
            <div className="flex items-center mt-1">
                <p className="text-4xl font-bold">
                    {showBalance ? `₦${rider.wallet.balance.toLocaleString()}` : '•••••'}
                </p>
                <button onClick={toggleBalanceVisibility} className="ml-4 text-white/80 hover:text-white">
                    {showBalance ? 'HIDE' : 'SHOW'}
                </button>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-center">
                <div>
                    <p className="text-xs opacity-80">Pending Commission</p>
                    <p className="font-bold text-lg">₦{rider.wallet.pendingCommissions.toLocaleString()}</p>
                </div>
                <button onClick={onAddFunds} className="bg-white text-[#00C569] font-bold py-2 px-5 rounded-lg text-sm">
                    Top Up
                </button>
            </div>
        </div>

        {rider.wallet.pendingCommissions > 0 && (
            <div className="bg-orange-100 border-l-4 border-orange-500 text-orange-700 p-4 mb-6 rounded-md" role="alert">
                <p>You have an outstanding commission balance. Please top up to continue accepting deliveries.</p>
            </div>
        )}

        <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Transaction History</h2>
            <div className="space-y-3">
                {mockTransactions.map(tx => (
                    <div key={tx.id} className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${tx.type === 'TopUp' ? 'bg-green-100' : 'bg-red-100'}`}>
                                <CashIcon className={`${tx.type === 'TopUp' ? 'text-green-600' : 'text-red-600'}`} />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">{tx.type === 'TopUp' ? 'Wallet Top Up' : 'Commission Deduction'}</p>
                                <p className="text-sm text-gray-500">{tx.date}</p>
                            </div>
                        </div>
                        <div>
                            <p className={`font-bold text-lg text-right ${tx.type === 'TopUp' ? 'text-green-600' : 'text-red-600'}`}>
                                {tx.type === 'TopUp' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
};

export default WalletScreen;

import { Link } from 'react-router-dom';
import SignalCard from '../components/SignalCard';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] p-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Your Crypto Wallet
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Securely connect and manage your MetaMask wallet with a modern, intuitive interface
          </p>
        </div>

        {/* Signal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <SignalCard
            title="Wallet Balance"
            subtitle="Total ETH Holdings"
            date="Today"
            metric={{
              icon: (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  viewBox="0 0 48 48"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 7a1 1 0 0 1 1-1h22a1 1 0 0 1 1 1v1h5a1 1 0 0 1 1 1v6a5 5 0 0 1-5 5h-1.683A12.02 12.02 0 0 1 26 27.834V34h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6v-6.166A12.02 12.02 0 0 1 12.683 20H11a5 5 0 0 1-5-5V9a1 1 0 0 1 1-1h5zm24 9v-6h4v5a3 3 0 0 1-3 3h-1zm-24-6H8v5a3 3 0 0 0 3 3h1z"
                    clipRule="evenodd"
                  />
                </svg>
              ),
              label: 'ETH',
              value: '2.45',
            }}
            users={{
              avatars: [
                'https://api.dicebear.com/7.x/avataaars/svg?seed=wallet1',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=wallet2',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=wallet3',
              ],
              count: '+12.5K',
            }}
            miniChart={{
              value: '2.45 ETH',
              trend: 'up',
            }}
            gradientColor="#3B82F6"
            to="/wallet"
          />

          <SignalCard
            title="Transactions"
            subtitle="Recent Activity"
            date="This Week"
            metric={{
              icon: (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              ),
              label: 'Txns',
              value: '127',
            }}
            users={{
              avatars: [
                'https://api.dicebear.com/7.x/avataaars/svg?seed=tx1',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=tx2',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=tx3',
              ],
              count: '+8.2K',
            }}
            miniChart={{
              value: '127',
              trend: 'up',
            }}
            gradientColor="#8B5CF6"
            to="/wallet"
          />

          <SignalCard
            title="Network Status"
            subtitle="Ethereum Mainnet"
            date="Live"
            metric={{
              icon: (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              ),
              label: 'Active',
              value: '✓',
            }}
            users={{
              avatars: [
                'https://api.dicebear.com/7.x/avataaars/svg?seed=net1',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=net2',
                'https://api.dicebear.com/7.x/avataaars/svg?seed=net3',
              ],
              count: '+35.0K',
            }}
            miniChart={{
              value: '99.9%',
              trend: 'up',
            }}
            gradientColor="#FBBF24"
            to="/wallet"
          />
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            to="/wallet"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold py-4 px-8 rounded-xl hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <span>Connect Wallet</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <p className="mt-4 text-sm text-gray-500">
            Navigate to the wallet page to connect your MetaMask
          </p>
        </div>
      </div>
    </div>
  );
}


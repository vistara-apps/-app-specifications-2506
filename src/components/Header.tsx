import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, TrendingUp, Vault, LineChart, Crown } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  onSubscriptionClick: () => void;
  subscriptionTier: string;
}

export default function Header({ activeTab, setActiveTab, onSubscriptionClick, subscriptionTier }: HeaderProps) {
  const tabs = [
    { id: 'dashboard', label: '100x Scores', icon: Zap },
    { id: 'trends', label: 'Trends & Alerts', icon: TrendingUp },
    { id: 'vaults', label: 'Dynamic Vaults', icon: Vault },
    { id: 'scenarios', label: 'Scenario Modeler', icon: LineChart },
  ];

  return (
    <header className="bg-surface border-b border-text-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-text-light">AlphaBeacon</h1>
              <p className="text-xs text-text-muted hidden sm:block">AI-Driven BSC Insights</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={onSubscriptionClick}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-smooth text-sm"
            >
              <Crown className="w-4 h-4 text-primary" />
              <span className="text-primary font-semibold hidden sm:inline">{subscriptionTier}</span>
              <span className="text-primary font-semibold sm:hidden">{subscriptionTier === 'Premium' ? 'Pro' : subscriptionTier}</span>
            </button>
            <ConnectButton />
          </div>
        </div>

        <nav className="flex gap-1 sm:gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-smooth whitespace-nowrap text-sm ${
                  activeTab === tab.id
                    ? 'bg-primary text-bg font-semibold'
                    : 'text-text-muted hover:text-text-light hover:bg-surface'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
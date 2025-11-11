import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TrendsAlerts from './components/TrendsAlerts';
import DynamicVaults from './components/DynamicVaults';
import ScenarioModeler from './components/ScenarioModeler';
import SubscriptionModal from './components/SubscriptionModal';
import { useSubscription } from './hooks/useSubscription';

type Tab = 'dashboard' | 'trends' | 'vaults' | 'scenarios';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const { tier } = useSubscription();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'trends':
        return <TrendsAlerts />;
      case 'vaults':
        return <DynamicVaults />;
      case 'scenarios':
        return <ScenarioModeler />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSubscriptionClick={() => setShowSubscriptionModal(true)}
        subscriptionTier={tier}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {renderContent()}
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal onClose={() => setShowSubscriptionModal(false)} />
      )}
    </div>
  );
}

export default App;
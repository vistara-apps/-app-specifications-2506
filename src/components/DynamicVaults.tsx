import { useState } from 'react';
import { Vault, Plus, TrendingUp, DollarSign } from 'lucide-react';
import { useAccount } from 'wagmi';
import { mockVaults } from '../data/mockData';

export default function DynamicVaults() {
  const { isConnected } = useAccount();
  const [showCreateModal, setShowCreateModal] = useState(false);

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-lg p-8 sm:p-12 shadow-card text-center">
        <Vault className="w-16 h-16 text-text-muted mx-auto mb-4" />
        <h2 className="text-xl sm:text-2xl font-bold text-text-light mb-2">Connect Your Wallet</h2>
        <p className="text-text-muted">Please connect your wallet to access Dynamic Vaults</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-light">Dynamic Vaults</h2>
          <p className="text-text-muted mt-1">Automated portfolio rebalancing for maximum alpha</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-primary hover:bg-accent text-bg font-semibold rounded-lg transition-smooth shadow-card hover:shadow-hover"
        >
          <Plus className="w-5 h-5" />
          <span>Create Vault</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {mockVaults.map((vault) => (
          <div
            key={vault.id}
            className="bg-surface rounded-lg p-4 sm:p-6 shadow-card hover:shadow-hover transition-smooth border border-text-muted/10 hover:border-primary/30"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-text-light mb-1">{vault.name}</h3>
                <p className="text-sm text-text-muted">{vault.strategy}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                vault.status === 'active'
                  ? 'bg-success/20 text-success'
                  : 'bg-text-muted/20 text-text-muted'
              }`}>
                {vault.status.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-text-muted mb-1">Total Value</p>
                <p className="text-lg sm:text-xl font-bold text-text-light flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {vault.totalValue.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted mb-1">APY</p>
                <p className="text-lg sm:text-xl font-bold text-success flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  {vault.apy}%
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-text-muted">Asset Allocation</p>
              {vault.assets.map((asset) => (
                <div key={asset.symbol} className="flex items-center justify-between">
                  <span className="text-sm text-text-light">{asset.symbol}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 bg-bg rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent"
                        style={{ width: `${asset.allocation}%` }}
                      />
                    </div>
                    <span className="text-sm text-text-muted w-12 text-right">{asset.allocation}%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-text-muted/10">
              <p className="text-xs text-text-muted">
                Rebalances: {vault.rebalanceFrequency} • 
                Last: {new Date(vault.lastRebalance).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-text-light mb-4">Create New Vault</h3>
            <p className="text-text-muted mb-4">
              This feature requires a Premium subscription. Upgrade to create automated rebalancing vaults.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 bg-bg text-text-light rounded-lg hover:bg-text-muted/10 transition-smooth"
              >
                Cancel
              </button>
              <button className="flex-1 px-4 py-2 bg-primary text-bg font-semibold rounded-lg hover:bg-accent transition-smooth">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
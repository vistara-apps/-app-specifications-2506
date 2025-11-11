import { Bell, TrendingUp, AlertTriangle, Activity } from 'lucide-react';
import { mockTrends, mockAnomalies } from '../data/mockData';

export default function TrendsAlerts() {
  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-4 sm:p-6 shadow-card">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-primary" />
          <h2 className="text-xl sm:text-2xl font-bold text-text-light">Emerging Trends</h2>
        </div>

        <div className="space-y-4">
          {mockTrends.map((trend) => (
            <div
              key={trend.id}
              className="p-4 bg-bg rounded-lg border border-text-muted/10 hover:border-primary/30 transition-smooth"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-text-light">{trend.type}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-24 bg-surface rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${trend.strength}%` }}
                    />
                  </div>
                  <span className="text-sm text-text-muted">{trend.strength}%</span>
                </div>
              </div>
              <p className="text-sm text-text-muted mb-3">{trend.description}</p>
              <div className="flex flex-wrap gap-2">
                {trend.relatedTokens.map((token) => (
                  <span
                    key={token}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                  >
                    {token}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface rounded-lg p-4 sm:p-6 shadow-card">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-warning" />
          <h2 className="text-xl sm:text-2xl font-bold text-text-light">Recent Anomalies</h2>
        </div>

        <div className="space-y-4">
          {mockAnomalies.map((anomaly) => (
            <div
              key={anomaly.id}
              className={`p-4 rounded-lg border ${
                anomaly.severity === 'high'
                  ? 'bg-danger/5 border-danger/30'
                  : anomaly.severity === 'medium'
                  ? 'bg-warning/5 border-warning/30'
                  : 'bg-primary/5 border-primary/30'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <Bell className={`w-5 h-5 ${
                    anomaly.severity === 'high' ? 'text-danger' :
                    anomaly.severity === 'medium' ? 'text-warning' :
                    'text-primary'
                  }`} />
                  <h3 className="font-semibold text-text-light">{anomaly.type}</h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  anomaly.severity === 'high'
                    ? 'bg-danger/20 text-danger'
                    : anomaly.severity === 'medium'
                    ? 'bg-warning/20 text-warning'
                    : 'bg-primary/20 text-primary'
                }`}>
                  {anomaly.severity.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-text-muted mb-2">{anomaly.description}</p>
              <p className="text-xs text-text-muted">
                Token: <span className="text-primary">{anomaly.tokenSymbol}</span> • 
                {new Date(anomaly.timestamp).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Play, RotateCcw } from 'lucide-react';

export default function ScenarioModeler() {
  const [scenario, setScenario] = useState('bull');
  const [investment, setInvestment] = useState(10000);
  const [duration, setDuration] = useState(12);

  const generateData = () => {
    const data = [];
    let value = investment;
    const volatility = scenario === 'bull' ? 0.15 : scenario === 'bear' ? -0.1 : 0.05;
    
    for (let i = 0; i <= duration; i++) {
      const growth = 1 + (volatility + (Math.random() - 0.5) * 0.1);
      value *= growth;
      data.push({
        month: i,
        value: Math.round(value),
        initial: investment,
      });
    }
    return data;
  };

  const [chartData, setChartData] = useState(generateData());

  const runSimulation = () => {
    setChartData(generateData());
  };

  const finalValue = chartData[chartData.length - 1]?.value || investment;
  const roi = ((finalValue - investment) / investment) * 100;

  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-4 sm:p-6 shadow-card">
        <h2 className="text-2xl sm:text-3xl font-bold text-text-light mb-6">Scenario Modeler</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm text-text-muted mb-2">Market Scenario</label>
            <select
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="w-full px-4 py-3 bg-bg border border-text-muted/20 rounded-lg text-text-light focus:outline-none focus:border-primary transition-smooth"
            >
              <option value="bull">Bull Market (+15% avg)</option>
              <option value="bear">Bear Market (-10% avg)</option>
              <option value="sideways">Sideways (+5% avg)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-text-muted mb-2">Initial Investment ($)</label>
            <input
              type="number"
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              className="w-full px-4 py-3 bg-bg border border-text-muted/20 rounded-lg text-text-light focus:outline-none focus:border-primary transition-smooth"
              min="100"
              step="100"
            />
          </div>

          <div>
            <label className="block text-sm text-text-muted mb-2">Duration (months)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full px-4 py-3 bg-bg border border-text-muted/20 rounded-lg text-text-light focus:outline-none focus:border-primary transition-smooth"
              min="1"
              max="36"
            />
          </div>
        </div>

        <div className="flex gap-3 mb-6">
          <button
            onClick={runSimulation}
            className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-accent text-bg font-semibold rounded-lg transition-smooth shadow-card hover:shadow-hover"
          >
            <Play className="w-5 h-5" />
            <span>Run Simulation</span>
          </button>
          <button
            onClick={() => {
              setScenario('bull');
              setInvestment(10000);
              setDuration(12);
              setChartData(generateData());
            }}
            className="flex items-center gap-2 px-6 py-3 bg-surface hover:bg-text-muted/10 text-text-light rounded-lg transition-smooth border border-text-muted/20"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-bg rounded-lg p-4">
            <p className="text-sm text-text-muted mb-1">Initial Investment</p>
            <p className="text-2xl font-bold text-text-light">${investment.toLocaleString()}</p>
          </div>
          <div className="bg-bg rounded-lg p-4">
            <p className="text-sm text-text-muted mb-1">Final Value</p>
            <p className="text-2xl font-bold text-primary">${finalValue.toLocaleString()}</p>
          </div>
          <div className="bg-bg rounded-lg p-4">
            <p className="text-sm text-text-muted mb-1">ROI</p>
            <p className={`text-2xl font-bold ${roi >= 0 ? 'text-success' : 'text-danger'}`}>
              {roi >= 0 ? '+' : ''}{roi.toFixed(2)}%
            </p>
          </div>
        </div>

        <div className="bg-bg rounded-lg p-4 h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 5%, 20%)" />
              <XAxis 
                dataKey="month" 
                stroke="hsl(240, 5%, 50%)"
                label={{ value: 'Months', position: 'insideBottom', offset: -5, fill: 'hsl(240, 5%, 50%)' }}
              />
              <YAxis 
                stroke="hsl(240, 5%, 50%)"
                label={{ value: 'Value ($)', angle: -90, position: 'insideLeft', fill: 'hsl(240, 5%, 50%)' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(240, 10%, 8%)', 
                  border: '1px solid hsl(240, 5%, 20%)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(43, 96%, 50%)" 
                strokeWidth={2}
                name="Portfolio Value"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="initial" 
                stroke="hsl(240, 5%, 50%)" 
                strokeWidth={1}
                strokeDasharray="5 5"
                name="Initial Investment"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
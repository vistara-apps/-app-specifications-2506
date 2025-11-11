import { TrendingUp, TrendingDown, ExternalLink } from 'lucide-react';
import { Token } from '../types';

interface TokenCardProps {
  token: Token;
}

export default function TokenCard({ token }: TokenCardProps) {
  const scoreColor = 
    token.score >= 80 ? 'text-success' :
    token.score >= 60 ? 'text-primary' :
    token.score >= 40 ? 'text-warning' :
    'text-danger';

  const priceChange = token.priceChange24h;
  const isPositive = priceChange >= 0;

  return (
    <div className="bg-surface rounded-lg p-4 sm:p-6 shadow-card hover:shadow-hover transition-smooth border border-text-muted/10 hover:border-primary/30">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
            <span className="text-lg sm:text-xl font-bold text-primary">{token.symbol[0]}</span>
          </div>
          <div>
            <h3 className="font-semibold text-text-light text-sm sm:text-base">{token.name}</h3>
            <p className="text-xs sm:text-sm text-text-muted">{token.symbol}</p>
          </div>
        </div>
        <a
          href={`https://bscscan.com/token/${token.address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-text-muted hover:text-primary transition-fast"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm text-text-muted">100x Score</span>
          <span className={`text-xl sm:text-2xl font-bold ${scoreColor}`}>{token.score}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm text-text-muted">Price</span>
          <div className="text-right">
            <p className="font-semibold text-text-light text-sm sm:text-base">${token.price.toFixed(6)}</p>
            <div className={`flex items-center gap-1 text-xs ${isPositive ? 'text-success' : 'text-danger'}`}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{Math.abs(priceChange).toFixed(2)}%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm text-text-muted">24h Volume</span>
          <span className="font-semibold text-text-light text-sm sm:text-base">${(token.volume24h / 1000000).toFixed(2)}M</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs sm:text-sm text-text-muted">Market Cap</span>
          <span className="font-semibold text-text-light text-sm sm:text-base">${(token.marketCap / 1000000).toFixed(2)}M</span>
        </div>

        <div className="pt-3 border-t border-text-muted/10">
          <div className="flex flex-wrap gap-1">
            {token.categories.map((category) => (
              <span
                key={category}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
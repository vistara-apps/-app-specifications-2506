import { useState } from 'react';
import TokenCard from './TokenCard';
import { mockTokens } from '../data/mockData';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'price' | 'volume'>('score');
  const [minScore, setMinScore] = useState(0);

  const filteredTokens = mockTokens
    .filter(token => 
      token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(token => token.score >= minScore)
    .sort((a, b) => {
      if (sortBy === 'score') return b.score - a.score;
      if (sortBy === 'price') return b.price - a.price;
      return b.volume24h - a.volume24h;
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="Search tokens..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-text-muted/20 rounded-lg text-text-light placeholder-text-muted focus:outline-none focus:border-primary transition-smooth"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-3 bg-surface border border-text-muted/20 rounded-lg text-text-light focus:outline-none focus:border-primary transition-smooth"
          >
            <option value="score">Sort by Score</option>
            <option value="price">Sort by Price</option>
            <option value="volume">Sort by Volume</option>
          </select>

          <div className="flex items-center gap-2 px-4 py-3 bg-surface border border-text-muted/20 rounded-lg">
            <SlidersHorizontal className="w-5 h-5 text-text-muted" />
            <input
              type="range"
              min="0"
              max="100"
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="w-20 sm:w-32"
            />
            <span className="text-sm text-text-muted min-w-[3ch]">{minScore}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredTokens.map((token) => (
          <TokenCard key={token.address} token={token} />
        ))}
      </div>

      {filteredTokens.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-muted">No tokens found matching your criteria</p>
        </div>
      )}
    </div>
  );
}
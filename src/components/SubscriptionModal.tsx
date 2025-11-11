import { X, Check, Crown, Zap, TrendingUp } from 'lucide-react';
import { useSubscription } from '../hooks/useSubscription';

interface SubscriptionModalProps {
  onClose: () => void;
}

export default function SubscriptionModal({ onClose }: SubscriptionModalProps) {
  const { tier, upgradeTier } = useSubscription();

  const plans = [
    {
      name: 'Free',
      price: '$0',
      icon: Zap,
      features: [
        'Basic market trends',
        'Limited token scores',
        'Community access',
      ],
      color: 'text-text-muted',
      bgColor: 'bg-text-muted/10',
    },
    {
      name: 'Basic',
      price: '$29',
      icon: TrendingUp,
      features: [
        'Full 100x token scores',
        'Automated trend alerts',
        'Advanced filtering',
        'Email notifications',
      ],
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      name: 'Premium',
      price: '$99',
      icon: Crown,
      features: [
        'Everything in Basic',
        'Dynamic vault creation',
        'Scenario modeling',
        'Priority support',
        'API access',
      ],
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-surface rounded-lg max-w-4xl w-full my-8">
        <div className="flex items-center justify-between p-6 border-b border-text-muted/20">
          <h2 className="text-2xl font-bold text-text-light">Choose Your Plan</h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-light transition-fast"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const isCurrentPlan = tier === plan.name;
              
              return (
                <div
                  key={plan.name}
                  className={`rounded-lg p-6 border-2 transition-smooth ${
                    isCurrentPlan
                      ? 'border-primary bg-primary/5'
                      : 'border-text-muted/20 hover:border-primary/50'
                  }`}
                >
                  <div className={`w-12 h-12 ${plan.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${plan.color}`} />
                  </div>

                  <h3 className="text-xl font-bold text-text-light mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-text-light">{plan.price}</span>
                    <span className="text-text-muted">/month</span>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-text-light">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      upgradeTier(plan.name as any);
                      onClose();
                    }}
                    disabled={isCurrentPlan}
                    className={`w-full py-3 rounded-lg font-semibold transition-smooth ${
                      isCurrentPlan
                        ? 'bg-text-muted/20 text-text-muted cursor-not-allowed'
                        : 'bg-primary hover:bg-accent text-bg shadow-card hover:shadow-hover'
                    }`}
                  >
                    {isCurrentPlan ? 'Current Plan' : 'Upgrade'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { BoxIcon } from 'lucide-react';
interface StatsCardProps {
  icon: BoxIcon;
  label: string;
  value: number;
  color?: 'blue' | 'green' | 'orange';
}
export function StatsCard({
  icon: Icon,
  label,
  value,
  color = 'blue'
}: StatsCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600'
  };
  return <div className="bg-white rounded-xl p-5 border border-neutral-200">
      <div className="flex items-center gap-3">
        <div className={`p-2.5 rounded-lg ${colorClasses[color]}`}>
          <Icon size={20} />
        </div>
        <div>
          <p className="text-2xl font-semibold text-neutral-900">{value}</p>
          <p className="text-sm text-neutral-600">{label}</p>
        </div>
      </div>
    </div>;
}
import React from 'react';
import { motion } from 'framer-motion';
import { BoxIcon } from 'lucide-react';
interface CategoryCardProps {
  icon: BoxIcon;
  label: string;
  count: number;
  color: string;
  bgColor: string;
}
export function CategoryCard({
  icon: Icon,
  label,
  count,
  color,
  bgColor
}: CategoryCardProps) {
  return <motion.div whileHover={{
    scale: 1.02
  }} whileTap={{
    scale: 0.98
  }} className="bg-white rounded-xl p-5 border border-neutral-200 cursor-pointer">
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2.5 rounded-lg ${bgColor}`}>
          <Icon size={20} className={color} />
        </div>
        <h3 className="font-semibold text-neutral-900">{label}</h3>
      </div>
      <p className="text-sm text-neutral-600">
        {count} {count === 1 ? 'item' : 'items'}
      </p>
    </motion.div>;
}
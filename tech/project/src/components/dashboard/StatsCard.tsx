import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function StatsCard({ title, value, icon: Icon, color, trend }: StatsCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <div className={`flex items-center text-xs ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              <span>{trend.isPositive ? '+' : ''}{trend.value}%</span>
              <span className="ml-1">this week</span>
            </div>
          )}
        </div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          className={`p-3 rounded-xl ${color}`}
        >
          <Icon size={24} className="text-white" />
        </motion.div>
      </div>
    </Card>
  );
}
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Star } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Festival } from '../../types';
import { format, differenceInDays } from 'date-fns';

interface FestivalCardProps {
  festival: Festival;
  onCreateContent: (festival: Festival) => void;
}

export function FestivalCard({ festival, onCreateContent }: FestivalCardProps) {
  const daysUntil = differenceInDays(festival.date, new Date());
  
  return (
    <Card className="p-4" onClick={() => onCreateContent(festival)}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-orange-600" />
          <h3 className="font-semibold text-gray-900">{festival.name}</h3>
        </div>
        {daysUntil <= 7 && daysUntil >= 0 && (
          <Badge variant="warning" size="sm">
            {daysUntil === 0 ? 'Today' : `${daysUntil}d left`}
          </Badge>
        )}
      </div>
      
      <p className="text-sm text-gray-600 mb-3">{festival.description}</p>
      <p className="text-xs text-gray-500 mb-3">
        {format(festival.date, 'MMM dd, yyyy')}
      </p>
      
      <div className="flex flex-wrap gap-1 mb-3">
        {festival.colors.slice(0, 3).map((color, index) => (
          <div
            key={index}
            className="w-4 h-4 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="flex items-center gap-1 text-xs text-orange-600 font-medium"
      >
        <Star size={12} />
        <span>Create Content</span>
      </motion.div>
    </Card>
  );
}
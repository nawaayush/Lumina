import React from 'react';
    import { motion } from 'framer-motion';
    import { LucideIcon } from 'lucide-react';

    interface StatsCardProps {
      title: string;
      value: string | number;
      icon: LucideIcon;
      trend?: string;
      color: string;
    }

    const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon: Icon, trend, color }) => {
      return (
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
              <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
            </div>
            {trend && (
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                {trend}
              </span>
            )}
          </div>
          <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        </motion.div>
      );
    };

    export default StatsCard;
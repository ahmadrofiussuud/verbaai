import React from 'react';
import { motion } from 'framer-motion';

export interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  isFab?: boolean;
}

export interface TabBarProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const TabBar: React.FC<TabBarProps> = ({
  tabs,
  activeTab,
  onChange,
  className = '',
}) => {
  return (
    <div className={`fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-4 pb-safe shadow-lg max-w-[430px] mx-auto md:hidden ${className}`}>
      <div className="flex justify-around items-center h-16 relative">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;

          if (tab.isFab) {
            return (
              <button
                key={tab.id}
                onClick={() => onChange(tab.id)}
                className="relative -top-5 flex flex-col items-center justify-center bg-brand-primary text-white w-14 h-14 rounded-full shadow-lg hover:bg-brand-dark transition-all duration-base ease-spring focus:outline-none focus:ring-4 focus:ring-brand-primary/30 active:scale-95"
                aria-label={tab.label}
              >
                <div className="text-xl">{tab.icon}</div>
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className="flex-1 flex flex-col items-center justify-center h-full relative focus:outline-none py-1 group"
            >
              {/* Active Slide Background */}
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-brand-xlight/50 rounded-md -z-10 mx-2 my-1"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              {/* Animated Top Dot */}
              {isActive && (
                <motion.div
                  layoutId="activeTabDot"
                  className="absolute top-0 w-1.5 h-1.5 bg-brand-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              {/* Icon */}
              <div className={`transition-transform duration-base ease-spring group-active:scale-90 ${
                isActive ? 'text-brand-primary' : 'text-gray-600 group-hover:text-gray-900'
              }`}>
                {tab.icon}
              </div>

              {/* Label */}
              <span className={`text-[10px] font-display font-medium mt-1 transition-colors duration-base ${
                isActive ? 'text-brand-primary font-semibold' : 'text-gray-600 group-hover:text-gray-900'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

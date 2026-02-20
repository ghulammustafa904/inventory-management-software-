import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiPackage, FiTrendingUp, FiTrendingDown, FiAlertCircle, FiDollarSign, FiBarChart2, FiUsers, FiTag, FiBell } from 'react-icons/fi';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/inventory', icon: FiPackage, label: 'Inventory' },
    { path: '/opening-stock', icon: FiBarChart2, label: 'Opening Stock' },
    { path: '/stock-in', icon: FiTrendingUp, label: 'Stock In' },
    { path: '/stock-out', icon: FiTrendingDown, label: 'Stock Out' },
    { path: '/dead-stock', icon: FiAlertCircle, label: 'Dead Stock' },
    { path: '/auction', icon: FiDollarSign, label: 'Auction' },
    { path: '/reports', icon: FiBarChart2, label: 'Reports' },
    { path: '/suppliers', icon: FiUsers, label: 'Suppliers' },
    { path: '/categories', icon: FiTag, label: 'Categories' },
    { path: '/notifications', icon: FiBell, label: 'Notifications' }
  ];

  return (
    <>
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-primary to-secondary text-white shadow-2xl z-40 overflow-y-auto"
      >
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-8">E-Store Inventory</h2>
          <nav>
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all duration-300 hover:bg-white/20 ${
                  location.pathname === item.path ? 'bg-white/30 shadow-lg' : ''
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </motion.aside>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;

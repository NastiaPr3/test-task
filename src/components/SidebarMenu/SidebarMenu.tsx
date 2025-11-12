import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './SidebarMenu.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: MenuItem[];
  title?: string;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  isOpen,
  onClose,
  items,
  title = 'Menu',
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className='sidebar-overlay'
            onClick={onClose}
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className='sidebar-menu'
          >
            <div className='sidebar-header'>
              <h2 className='sidebar-title'>{title}</h2>
              <button
                className='sidebar-close-btn'
                onClick={onClose}
                aria-label='Close menu'
              >
                <svg width='24' height='24' viewBox='0 0 24 24' fill='none'>
                  <path
                    d='M18 6L6 18M6 6L18 18'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                  />
                </svg>
              </button>
            </div>

            <nav className='sidebar-nav'>
              {items.map(item => (
                <MenuItemComponent
                  key={item.id}
                  item={item}
                  onClose={onClose}
                />
              ))}
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

interface MenuItemComponentProps {
  item: MenuItem;
  onClose: () => void;
  level?: number;
}

const MenuItemComponent: React.FC<MenuItemComponentProps> = ({
  item,
  onClose,
  level = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    } else {
      item.onClick?.();
      onClose();
    }
  };

  return (
    <div className='menu-item-wrapper'>
      <button
        className={`menu-item menu-item-level-${level} ${isExpanded ? 'expanded' : ''}`}
        onClick={handleClick}
      >
        {item.icon && <span className='menu-item-icon'>{item.icon}</span>}
        <span className='menu-item-label'>{item.label}</span>
        {hasChildren && (
          <motion.svg
            width='20'
            height='20'
            viewBox='0 0 20 20'
            fill='none'
            className='menu-item-arrow'
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path
              d='M7 6L11 10L7 14'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </motion.svg>
        )}
      </button>

      <AnimatePresence>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className='menu-submenu'
          >
            {item.children?.map(child => (
              <MenuItemComponent
                key={child.id}
                item={child}
                onClose={onClose}
                level={level + 1}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

import React from 'react';

export type IconType =
  | 'home'
  | 'profile'
  | 'products'
  | 'orders'
  | 'help'
  | 'settings'
  | 'add'
  | 'list'
  | 'faq'
  | 'contact';

export interface MenuIconProps {
  type: IconType;
  size?: number;
}

const icons: Record<IconType, string> = {
  home: '/assets/home.svg',
  profile: '/assets/user.svg',
  products: '/assets/products.svg',
  orders: '/assets/orders.svg',
  help: '/assets/help.svg',
  settings: '/assets/info.svg',
  add: '/assets/info.svg',
  list: '/assets/info.svg',
  faq: '/assets/help.svg',
  contact: '/assets/info.svg',
};

export const Icon: React.FC<MenuIconProps> = ({ type, size = 20 }) => {
  const iconSrc = icons[type] || icons.home;

  return <img src={iconSrc} alt={type} width={size} height={size} />;
};

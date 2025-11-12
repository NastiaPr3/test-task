import { MenuItemConfig } from '../utils/menuHelpers';

export const menuConfig: MenuItemConfig[] = [
  {
    id: 'home',
    label: 'Home',
    iconType: 'home',
    onClick: () => console.info('Navigate to home'),
  },
  {
    id: 'profile',
    label: 'Profile',
    iconType: 'profile',
    children: [
      {
        id: 'edit-profile',
        label: 'Edit Profile',
        iconType: 'settings',
        onClick: () => console.info('Edit profile'),
      },
      {
        id: 'settings',
        label: 'Settings',
        iconType: 'settings',
        onClick: () => console.info('Settings'),
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    iconType: 'products',
    children: [
      {
        id: 'all-products',
        label: 'All Products',
        iconType: 'list',
        onClick: () => console.info('All products'),
      },
      {
        id: 'add-product',
        label: 'Add Product',
        iconType: 'add',
        onClick: () => console.info('Add product'),
      },
      {
        id: 'categories',
        label: 'Categories',
        iconType: 'list',
        onClick: () => console.info('Categories'),
      },
    ],
  },
  {
    id: 'orders',
    label: 'Orders',
    iconType: 'orders',
    onClick: () => console.info('Orders'),
  },
  {
    id: 'help',
    label: 'Help',
    iconType: 'help',
    children: [
      {
        id: 'faq',
        label: 'FAQ',
        iconType: 'faq',
        onClick: () => console.info('FAQ'),
      },
      {
        id: 'contact',
        label: 'Contact Us',
        iconType: 'contact',
        onClick: () => console.info('Contact'),
      },
    ],
  },
];

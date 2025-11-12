import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { SidebarMenu, MenuItem } from './SidebarMenu';
import { useState } from 'react';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Navigation/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

const HomeIcon = () => <img src='/assets/home.svg' alt='Home' />;

const UserIcon = () => <img src='/assets/user.svg' alt='User' />;

const SettingsIcon = () => <img src='/assets/settings.svg' alt='Settings' />;

const DocumentIcon = () => <img src='/assets/document.svg' alt='Document' />;

const simpleMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Home',
    icon: <HomeIcon />,
    onClick: () => console.log('Home'),
  },
  {
    id: '2',
    label: 'Profile',
    icon: <UserIcon />,
    onClick: () => console.log('Profile'),
  },
  {
    id: '3',
    label: 'Settings',
    icon: <SettingsIcon />,
    onClick: () => console.log('Settings'),
  },
];

const nestedMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Home',
    icon: <HomeIcon />,
    onClick: () => console.log('Home'),
  },
  {
    id: '2',
    label: 'Documents',
    icon: <DocumentIcon />,
    children: [
      {
        id: '2-1',
        label: 'All documents',
        onClick: () => console.log('All documents'),
      },
      {
        id: '2-2',
        label: 'Recent',
        onClick: () => console.log('Recent'),
      },
      {
        id: '2-3',
        label: 'Archive',
        onClick: () => console.log('Archive'),
      },
    ],
  },
  {
    id: '3',
    label: 'Settings',
    icon: <SettingsIcon />,
    children: [
      {
        id: '3-1',
        label: 'General',
        onClick: () => console.log('General'),
      },
      {
        id: '3-2',
        label: 'Security',
        onClick: () => console.log('Security'),
      },
    ],
  },
];

const deeplyNestedMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Home',
    icon: <HomeIcon />,
    onClick: () => console.log('Home'),
  },
  {
    id: '2',
    label: 'Products',
    icon: <DocumentIcon />,
    children: [
      {
        id: '2-1',
        label: 'Electronics',
        children: [
          {
            id: '2-1-1',
            label: 'Laptops',
            onClick: () => console.log('Laptops'),
          },
          {
            id: '2-1-2',
            label: 'Phones',
            onClick: () => console.log('Phones'),
          },
        ],
      },
      {
        id: '2-2',
        label: 'Clothing',
        children: [
          {
            id: '2-2-1',
            label: "Men's",
            onClick: () => console.log("Men's"),
          },
          {
            id: '2-2-2',
            label: "Women's",
            onClick: () => console.log("Women's"),
          },
        ],
      },
    ],
  },
  {
    id: '3',
    label: 'Settings',
    icon: <SettingsIcon />,
    onClick: () => console.log('Settings'),
  },
];

const SidebarTemplate = (items: MenuItem[], title?: string) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div style={{ height: '100vh', background: '#f5f5f5', padding: '20px' }}>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          padding: '10px 20px',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 500,
        }}
      >
        Open Menu
      </button>
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        title={title}
      />
    </div>
  );
};

export const Simple: Story = {
  render: () => SidebarTemplate(simpleMenuItems),
};

export const WithNestedItems: Story = {
  render: () => SidebarTemplate(nestedMenuItems, 'Navigation'),
};

export const DeeplyNested: Story = {
  render: () => SidebarTemplate(deeplyNestedMenuItems, 'Catalog'),
};

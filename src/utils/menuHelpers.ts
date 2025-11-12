import React from 'react';
import { Icon, IconType } from '../ui/Icon';
import { MenuItem } from '../components/SidebarMenu/SidebarMenu';

export interface MenuItemConfig {
  id: string;
  label: string;
  iconType?: IconType;
  onClick?: () => void;
  children?: MenuItemConfig[];
}

export const createMenuItem = (config: MenuItemConfig): MenuItem => ({
  id: config.id,
  label: config.label,
  icon: config.iconType
    ? React.createElement(Icon, { type: config.iconType })
    : undefined,
  onClick: config.onClick,
  children: config.children?.map(createMenuItem),
});

export const createMenuItems = (configs: MenuItemConfig[]): MenuItem[] =>
  configs.map(createMenuItem);

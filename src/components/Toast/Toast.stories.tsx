import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { Toast } from './Toast';

const meta: Meta<typeof Toast> = {
  title: 'Feedback/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  args: {
    message: 'Operation completed successfully!',
    type: 'success',
    isVisible: true,
    duration: 0,
  },
};

export const Error: Story = {
  args: {
    message: 'An error occurred. Please try again.',
    type: 'error',
    isVisible: true,
    duration: 0,
  },
};

export const Warning: Story = {
  args: {
    message: 'Warning! Please check the entered data.',
    type: 'warning',
    isVisible: true,
    duration: 0,
  },
};

export const Info: Story = {
  args: {
    message: 'Informational message for the user.',
    type: 'info',
    isVisible: true,
    duration: 0,
  },
};

export const AutoDismiss3Seconds: Story = {
  args: {
    message: 'This message will disappear in 3 seconds',
    type: 'info',
    isVisible: true,
    duration: 3000,
  },
};

export const AutoDismiss5Seconds: Story = {
  args: {
    message: 'This message will disappear in 5 seconds',
    type: 'success',
    isVisible: true,
    duration: 5000,
  },
};

export const WithoutCloseButton: Story = {
  args: {
    message: 'Message without close button',
    type: 'info',
    isVisible: true,
    showCloseButton: false,
    duration: 0,
  },
};

export const LongMessage: Story = {
  args: {
    message:
      'This is a very long message that demonstrates how toast displays a lot of text. The component should correctly handle long content.',
    type: 'info',
    isVisible: true,
    duration: 0,
  },
};

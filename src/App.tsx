import './App.css';
import { useState } from 'react';
import { SidebarMenu } from './components/SidebarMenu/SidebarMenu';
import { Toast } from './components/Toast/Toast';
import { InputDemo } from './components/InputDemo';
import { createMenuItems } from './utils/menuHelpers';
import { menuConfig } from './config/menuConfig';
import { appStyles, buttonHoverHandlers } from './styles/appStyles';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showToast, setShowToast] = useState(true);

  return (
    <div className='App'>
      <header style={appStyles.header}>
        <h1 style={appStyles.title}>Component Demo</h1>
        <button
          onClick={() => setIsMenuOpen(true)}
          style={appStyles.menuButton}
          {...buttonHoverHandlers}
        >
          ☰ Open Menu
        </button>
      </header>

      <main style={appStyles.main}>
        <section style={appStyles.section}>
          <h2 style={appStyles.sectionTitle}>Input Components</h2>

          <div className='grid-inputs' style={appStyles.inputGrid}>
            <InputDemo
              title='Basic Text Input'
              placeholder='Enter your name...'
              label='Full Name'
            />

            <InputDemo
              title='Email Input'
              type='email'
              placeholder='Enter your email...'
              label='Email Address'
            />

            <InputDemo
              title='Password Input'
              type='password'
              placeholder='Enter password...'
              label='Password'
            />

            <InputDemo
              title='Number Input'
              type='number'
              placeholder='Enter amount...'
              label='Amount'
            />

            <InputDemo
              title='Clearable Input'
              placeholder='Type to see clear button...'
              label='Search'
              clearable
            />

            <InputDemo
              title='Input with Error'
              placeholder='Invalid input example'
              label='Username'
              error='Username is already taken'
            />
          </div>
        </section>

        <section>
          <h2 style={appStyles.sectionTitle}>Toast Notifications</h2>

          <div style={appStyles.buttonGroup}>
            <button
              onClick={() => setShowToast(true)}
              style={appStyles.successButton}
            >
              Show Toast
            </button>
            <button
              onClick={() => setShowToast(false)}
              style={appStyles.dangerButton}
            >
              Hide Toast
            </button>
          </div>

          {showToast && (
            <Toast
              message='Welcome to the component demo! This is a sample notification.'
              isVisible={showToast}
              duration={0}
              onClose={() => setShowToast(false)}
            />
          )}
        </section>
      </main>

      <SidebarMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        items={createMenuItems(menuConfig)}
        title='Navigation Menu'
      />
    </div>
  );
}

export default App;

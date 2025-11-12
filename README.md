# React UI Components Library

Test Task

## 📦 Components

### Input Component
A versatile input component with multiple variants.

![Input Components](./__screenshots__/Components/Input/Default.png)
![Input Components](./__screenshots__/Components/Input/Password.png)

**Features:**
- Multiple input types (text, email, password, number)
- Built-in clear functionality
- Password visibility toggle
- Customizable labels and placeholders

### Sidebar Menu
An animated sidebar navigation with nested menu support.

![Sidebar Menu](./__screenshots__/Navigation/SidebarMenu/Simple.png)

**Features:**
- Smooth animations with Framer Motion
- Multi-level nested menus
- Icon support with SVG assets
- Responsive design

### Toast Notifications
User-friendly notification system with multiple variants.

![Toast Notifications](./__screenshots__/Feedback/Toast/Info.png)
![Toast Notifications](./__screenshots__/Feedback/Toast/Error.png)

**Features:**
- Multiple types (success, error, warning, info)
- Auto-dismiss functionality
- Custom duration settings
- Animated entrance/exit
- Close button option

## 🛠️ Tech Stack

- **React 19.2.0** - Latest React with improved performance
- **TypeScript 4.9.5** - Static type checking
- **Framer Motion 12.23.24** - Smooth animations and transitions
- **Storybook 10.0.7** - Component documentation and development
- **ESLint & Prettier** - Code quality and formatting
- **CSS3** - Modern styling with Grid, Flexbox, and custom properties

## 📱 Screenshots

### Component Gallery
![Input Variants](./__screenshots__/Components/Input/With_Error.png)
*Input component with error state demonstration*

![Sidebar Menu](./__screenshots__/Navigation/SidebarMenu/With_Nested_Items.png)
*Sidebar menu with nested navigation items*

![Toast Variants](./__screenshots__/Feedback/Toast/Success.png)
*Toast notification system with different types*

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd test-task
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the app

### Development Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Start Storybook
npm run storybook

# Lint code
npm run lint

# Format code
npm run format

# Type checking
npm run type-check
```

## 📖 Storybook

View component documentation and interactive demos:

```bash
npm run storybook
```

Opens Storybook at [http://localhost:6006](http://localhost:6006)

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Input/          # Input component with variants
│   ├── SidebarMenu/    # Animated sidebar navigation
│   ├── Toast/          # Notification system
│   └── InputDemo/      # Demo wrapper component
├── config/             # Application configuration
│   └── menuConfig.ts   # Menu structure configuration
├── styles/             # Centralized styling
│   └── appStyles.ts    # Component style definitions
├── ui/
│   └── Icon.tsx        # Icon component    
├── utils/              # Utility functions
│   └── menuHelpers.ts  # Menu generation helpers

__screenshots__/         # Storybook generated screenshots
├── Components/         # Component screenshots
├── Feedback/          # Toast notification screenshots
└── Navigation/        # Menu component screenshots
```
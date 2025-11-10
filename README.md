# Family Properties Management System

A modern React-based web application for managing family-owned properties and family members. Built with React, Tailwind CSS, and React Router.

## Features

### 📊 Dashboard

- Overview of total properties, active properties, and family members
- Total estimated property value calculation
- Recent properties list
- Property type distribution

### 🏘️ Properties Management

- **CRUD Operations**: Add, Edit, and Delete properties
- **Property Details**: Name, location, type, estimated value, and owner
- **Search & Filter**: Search by name/location, filter by type and owner
- **Status Toggle**: Mark properties as active or inactive
- **Property Types**: House, Apartment, Land, Commercial, and Other

### 👥 Family Members Management

- **CRUD Operations**: Add, Edit, and Delete family members
- **Member Details**: Name, role, email, and phone
- **Roles**: Owner, Manager, Tenant, and Other
- **Property Assignment**: Easily assign properties to family members
- **Property Overview**: See which properties each member owns
- **Search**: Find members quickly by name or email

### 🎨 Additional Features

- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **LocalStorage**: All data persists in browser (no backend needed)
- **Confirmation Dialogs**: Safe deletion with confirmation prompts
- **Modal Forms**: Clean popup forms for adding/editing
- **Navigation**: Smooth navigation with React Router

## Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management
- **LocalStorage** - Data persistence

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:

```bash
cd family-properties-management
```

2. Install dependencies (if not already done):

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit:

```
http://localhost:5173
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## Project Structure

```
family-properties-management/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Modal.jsx
│   │   ├── ConfirmDialog.jsx
│   │   └── StatCard.jsx
│   ├── contexts/            # React Context providers
│   │   ├── ThemeContext.jsx
│   │   ├── PropertiesContext.jsx
│   │   └── FamilyMembersContext.jsx
│   ├── pages/               # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Properties.jsx
│   │   └── FamilyMembers.jsx
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── package.json             # Dependencies
```

## Usage Guide

### Managing Properties

1. **Add a Property**: Click "+ Add Property" button, fill in the form, and submit
2. **Edit a Property**: Click "Edit" on any property card, modify details, and save
3. **Delete a Property**: Click "Delete" and confirm the action
4. **Toggle Status**: Click "Activate/Deactivate" to change property status
5. **Search & Filter**: Use the search bar and dropdowns to find specific properties

### Managing Family Members

1. **Add a Member**: Click "+ Add Member", enter details, and submit
2. **Edit a Member**: Click "Edit" on any member card, update info, and save
3. **Delete a Member**: Click "Delete" and confirm
4. **Assign Property**: Click "Assign Property" on a member card and select a property

### Dark Mode

Click the moon/sun icon in the navigation bar to toggle between light and dark themes. Your preference is saved automatically.

## Data Persistence

All data is stored in your browser's LocalStorage. This means:

- ✅ Data persists across page refreshes
- ✅ No backend or database required
- ⚠️ Data is specific to your browser
- ⚠️ Clearing browser data will reset the app

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Export data to CSV/PDF
- Property images upload
- Advanced analytics and charts
- Property maintenance tracking
- Document management
- Multi-user support with authentication

## License

This project is open source and available under the MIT License.

## Author

Built with ❤️ for families managing their properties efficiently.

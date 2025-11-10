import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { PropertiesProvider } from './contexts/PropertiesContext';
import { FamilyMembersProvider } from './contexts/FamilyMembersContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import FamilyMembers from './pages/FamilyMembers';

function App() {
  return (
    <ThemeProvider>
      <PropertiesProvider>
        <FamilyMembersProvider>
          <Router>
            <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
              <Navbar />
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/properties" element={<Properties />} />
                <Route path="/family-members" element={<FamilyMembers />} />
              </Routes>
            </div>
          </Router>
        </FamilyMembersProvider>
      </PropertiesProvider>
    </ThemeProvider>
  );
}

export default App;

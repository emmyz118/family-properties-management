import { createContext, useContext, useState, useEffect } from 'react';

const PropertiesContext = createContext();

export const useProperties = () => {
  const context = useContext(PropertiesContext);
  if (!context) {
    throw new Error('useProperties must be used within a PropertiesProvider');
  }
  return context;
};

const INITIAL_PROPERTIES = [
  {
    id: 1,
    name: 'Sunset Villa',
    location: 'Beverly Hills, CA',
    type: 'house',
    estimatedValue: 2500000,
    owner: 'John Smith',
    status: 'active',
  },
  {
    id: 2,
    name: 'Downtown Apartment',
    location: 'New York, NY',
    type: 'apartment',
    estimatedValue: 850000,
    owner: 'Jane Doe',
    status: 'active',
  },
  {
    id: 3,
    name: 'Family Farm Land',
    location: 'Austin, TX',
    type: 'land',
    estimatedValue: 450000,
    owner: 'John Smith',
    status: 'inactive',
  },
];

export const PropertiesProvider = ({ children }) => {
  const [properties, setProperties] = useState(() => {
    const saved = localStorage.getItem('properties');
    return saved ? JSON.parse(saved) : INITIAL_PROPERTIES;
  });

  useEffect(() => {
    localStorage.setItem('properties', JSON.stringify(properties));
  }, [properties]);

  const addProperty = (property) => {
    const newProperty = {
      ...property,
      id: Date.now(),
      status: property.status || 'active',
    };
    setProperties([...properties, newProperty]);
  };

  const updateProperty = (id, updatedProperty) => {
    setProperties(
      properties.map((property) =>
        property.id === id ? { ...property, ...updatedProperty } : property
      )
    );
  };

  const deleteProperty = (id) => {
    setProperties(properties.filter((property) => property.id !== id));
  };

  const togglePropertyStatus = (id) => {
    setProperties(
      properties.map((property) =>
        property.id === id
          ? { ...property, status: property.status === 'active' ? 'inactive' : 'active' }
          : property
      )
    );
  };

  return (
    <PropertiesContext.Provider
      value={{
        properties,
        addProperty,
        updateProperty,
        deleteProperty,
        togglePropertyStatus,
      }}
    >
      {children}
    </PropertiesContext.Provider>
  );
};

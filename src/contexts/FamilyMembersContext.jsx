import { createContext, useContext, useState, useEffect } from 'react';

const FamilyMembersContext = createContext();

export const useFamilyMembers = () => {
  const context = useContext(FamilyMembersContext);
  if (!context) {
    throw new Error('useFamilyMembers must be used within a FamilyMembersProvider');
  }
  return context;
};

const INITIAL_MEMBERS = [
  {
    id: 1,
    name: 'John Smith',
    role: 'owner',
    email: 'john.smith@email.com',
    phone: '+1 234-567-8901',
  },
  {
    id: 2,
    name: 'Jane Doe',
    role: 'owner',
    email: 'jane.doe@email.com',
    phone: '+1 234-567-8902',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    role: 'manager',
    email: 'bob.johnson@email.com',
    phone: '+1 234-567-8903',
  },
];

export const FamilyMembersProvider = ({ children }) => {
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('familyMembers');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  useEffect(() => {
    localStorage.setItem('familyMembers', JSON.stringify(members));
  }, [members]);

  const addMember = (member) => {
    const newMember = {
      ...member,
      id: Date.now(),
    };
    setMembers([...members, newMember]);
  };

  const updateMember = (id, updatedMember) => {
    setMembers(
      members.map((member) =>
        member.id === id ? { ...member, ...updatedMember } : member
      )
    );
  };

  const deleteMember = (id) => {
    setMembers(members.filter((member) => member.id !== id));
  };

  return (
    <FamilyMembersContext.Provider
      value={{
        members,
        addMember,
        updateMember,
        deleteMember,
      }}
    >
      {children}
    </FamilyMembersContext.Provider>
  );
};

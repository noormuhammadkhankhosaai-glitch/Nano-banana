
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { GeneratedImageRecord } from '../types'; // Import the new interface

interface User {
  email: string;
  username?: string;
  role: 'user' | 'admin';
  generatedImages: GeneratedImageRecord[]; // Add generatedImages to User
}

export interface UserRecord {
  email: string;
  username?: string;
  password?: string;
  role: 'user' | 'admin';
  joinedAt: string;
  generatedImages: GeneratedImageRecord[]; // Add generatedImages to UserRecord
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  allUsers: UserRecord[];
  signIn: (email: string, password?: string) => Promise<void>;
  signUp: (email: string, username: string, password?: string) => Promise<void>;
  signOut: () => void;
  deleteUser: (email: string) => void;
  saveGeneratedImage: (imageUrl: string, prompt: string) => void; // Add saveGeneratedImage
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_EMAIL = 'admin@nanobanana.com';
const ADMIN_PASS = 'admin123';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state lazily from localStorage to ensure data is available immediately
  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  const [allUsers, setAllUsers] = useState<UserRecord[]>(() => {
    try {
      const storedDb = localStorage.getItem('nanobanana_users_db');
      return storedDb ? JSON.parse(storedDb) : [];
    } catch {
      return [];
    }
  });

  // Effect to ensure `allUsers` state is up-to-date with localStorage on mount/update
  // This helps prevent data loss if localStorage is modified externally or in other tabs
  useEffect(() => {
    try {
      const storedDb = localStorage.getItem('nanobanana_users_db');
      if (storedDb) {
        const parsedDb = JSON.parse(storedDb);
        // Only update if there's a real difference to avoid infinite loops
        if (JSON.stringify(parsedDb) !== JSON.stringify(allUsers)) {
          setAllUsers(parsedDb);
        }
      }
    } catch (e) {
      console.error("Failed to parse users from localStorage:", e);
    }
  }, [allUsers]);


  const saveUserToDb = (record: UserRecord) => {
    setAllUsers(prev => {
        // Always merge with latest from LS to prevent overwriting other tab changes
        let currentDb = prev;
        try {
             const stored = localStorage.getItem('nanobanana_users_db');
             if (stored && stored !== '[]') currentDb = JSON.parse(stored); // Don't load an empty array if actual data exists
        } catch(e) {}

        const existingIndex = currentDb.findIndex(u => u.email.toLowerCase().trim() === record.email.toLowerCase().trim()); // Case-insensitive match
        let newDb;
        
        if (existingIndex >= 0) {
            newDb = [...currentDb];
            newDb[existingIndex] = { ...currentDb[existingIndex], ...record }; // Merge updates
        } else {
            newDb = [...currentDb, record];
        }
        
        localStorage.setItem('nanobanana_users_db', JSON.stringify(newDb));
        return newDb;
    });
  };

  const signIn = async (email: string, password?: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));

    let role: 'user' | 'admin' = 'user';
    let username = '';
    let generatedImages: GeneratedImageRecord[] = [];
    
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        role = 'admin';
        username = 'Administrator';
        // Admin user might not have generated images
        generatedImages = []; 
    } else {
        // Refresh DB check
        let currentDb = allUsers;
        try {
             const stored = localStorage.getItem('nanobanana_users_db');
             if (stored) currentDb = JSON.parse(stored);
             setAllUsers(currentDb); // Update state if stale
        } catch(e) {}

        const foundUser = currentDb.find(u => u.email.toLowerCase().trim() === email.toLowerCase().trim());
        if (!foundUser) {
             throw new Error("User not found. Please sign up.");
        }
        if (password && foundUser.password && foundUser.password !== password) {
            throw new Error("Incorrect password.");
        }
        username = foundUser.username || '';
        generatedImages = foundUser.generatedImages || []; // Load user's images
        role = foundUser.role;
    }

    const fakeUser: User = { email, username, role, generatedImages };
    localStorage.setItem('user', JSON.stringify(fakeUser));
    setUser(fakeUser);
  };

  const signUp = async (email: string, username: string, password?: string) => {
    await new Promise(resolve => setTimeout(resolve, 800));

    let currentDb: UserRecord[] = [];
    try {
        const storedDb = localStorage.getItem('nanobanana_users_db');
        if (storedDb) {
            currentDb = JSON.parse(storedDb);
        }
    } catch (e) {
        currentDb = [];
    }

    if (currentDb.some(u => u.email.toLowerCase().trim() === email.toLowerCase().trim())) {
        throw new Error("An account with this email already exists. Please sign in.");
    }

    const newUserRecord: UserRecord = { 
        email, 
        username,
        password, 
        role: 'user', 
        joinedAt: new Date().toISOString(),
        generatedImages: [], // Initialize empty array for new user
    };

    saveUserToDb(newUserRecord); // Save to DB first

    const fakeUser: User = { email, username, role: 'user', generatedImages: [] };
    localStorage.setItem('user', JSON.stringify(fakeUser));
    setUser(fakeUser); // Update context user
  };

  const signOut = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.location.hash = '';
  };
  
  const deleteUser = (email: string) => {
    setAllUsers(prev => {
        const newDb = prev.filter(u => u.email.toLowerCase().trim() !== email.toLowerCase().trim());
        localStorage.setItem('nanobanana_users_db', JSON.stringify(newDb));
        return newDb;
    });
    if (user?.email.toLowerCase().trim() === email.toLowerCase().trim()) {
        signOut();
    }
  };

  const saveGeneratedImage = (imageUrl: string, prompt: string) => {
    if (!user) return;

    const newImage: GeneratedImageRecord = {
      id: Date.now().toString(), // Simple unique ID
      url: imageUrl,
      prompt: prompt,
      timestamp: new Date().toISOString(),
    };

    // Update current user's state
    setUser(prev => {
      if (!prev) return null;
      const updatedUser = {
        ...prev,
        generatedImages: [...(prev.generatedImages || []), newImage],
      };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    });

    // Update allUsers database in localStorage
    setAllUsers(prevDb => {
      const updatedDb = prevDb.map(u => {
        if (u.email.toLowerCase().trim() === user.email.toLowerCase().trim()) {
          return {
            ...u,
            generatedImages: [...(u.generatedImages || []), newImage],
          };
        }
        return u;
      });
      localStorage.setItem('nanobanana_users_db', JSON.stringify(updatedDb));
      return updatedDb;
    });
  };


  return (
    <AuthContext.Provider value={{ 
        user, 
        isAdmin: user?.role === 'admin',
        allUsers,
        signIn, 
        signUp, 
        signOut, 
        deleteUser,
        saveGeneratedImage,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
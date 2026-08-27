import React, { createContext, useContext, useState } from 'react';
const AuthContext = createContext(null);
export function AuthProvider({ children }) { const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('campusly_user') || 'null')); const login = data => { localStorage.setItem('campusly_token', data.token); localStorage.setItem('campusly_user', JSON.stringify(data.user)); setUser(data.user); }; const logout = () => { localStorage.removeItem('campusly_token'); localStorage.removeItem('campusly_user'); setUser(null); }; return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>; }
export const useAuth = () => useContext(AuthContext);

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  username: string;
  name: string;
  role: string;
  avatar: string;
  password?: string;
}

export const INITIAL_USERS: User[] = [
  {
    id: '1',
    username: 'marcus',
    name: '马库斯',
    role: '首席技师',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzS_aXf80tOjcwud4IpIOG351WwcHO1ZdXjByH7ZPOuHOy4aX7jHcjPGnj3xbNDTE-EGHG81j5Aet0ygoRpGph-sTR1p1T_ykOtCIHnvQWPoBsMeIHfINwPhPpF0JS920Gyq5jroYjAhXEI1vi7pBFcnz7Y9_qY1U1QT19Jc-Xw6mPqn4m0xbtA_apGspFniZ-CgfpPofZr15Z47pHHVZ1-wd9FF7a6A5gnY-q9X3Zjs7fjT79BPXEDuxa77mqUDkcNoaRcA58Cx9d',
    password: 'password123'
  },
  {
    id: '2',
    username: 'sarah',
    name: '陈莎拉',
    role: '土木工程师',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI7h4X6g66hRmHF3ugmjI6-ob0EMAZrwO9QwvFn8bE1oqWJi2CkRrMb2U4uvKmz3uQq4f-6DqOenQn0tLAtP9v0TMHl2jPVk7Wz2NQBBOmp3mbU9A2Zq37nvntL2AVDqDU51PKzq_0bstuw0x_W5GxotTUhFHclO9Z6wMDKk8ddNiXywzHLZ_fjSKb_lWsB8id2_Hlr2Pn2dWvmMb5U-g5IE_6o1oGrfZfiA1xt3J392KB9wcQ5niM8RYb2Mlxg0pQ5wKBzDXqoqbu',
    password: 'password123'
  },
  {
    id: '3',
    username: 'david',
    name: '大卫·米勒',
    role: '电工',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9PS-mwCZX_Yfo7yQbBh2z2ejprv1b4S8iCrihBykwP6NIzn3BUizYRt8txioc6P4Pel6k_37dTMewfuF2q77khL0AKsoBJMwVE9Yi2Fw8mA5FsuJV9lMvWQ7DZKG5j7z-BnmmJ8dN-zo9HD-uHcZXedgb46kVeAYIOJ-5zhpK9EZdfGMRFtSfUWcwk9MOeOLXsnLO8aaISvw-0JRHhTtAYub-Ut4e_p_qKeX5sfVI62soVj1Qlu_tQpnASmcNYax7iJeWppCqkHg-',
    password: 'password123'
  }
];

interface AuthContextType {
  user: User | null;
  allUsers: User[];
  login: (userId: string) => void;
  loginWithCredentials: (username: string, password: string) => boolean;
  register: (userData: Omit<User, 'id'>) => boolean;
  logout: () => void;
  switchUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('waterops_all_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('waterops_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('waterops_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  const login = (userId: string) => {
    const selectedUser = allUsers.find(u => u.id === userId);
    if (selectedUser) {
      setUser(selectedUser);
      localStorage.setItem('waterops_user', JSON.stringify(selectedUser));
    }
  };

  const loginWithCredentials = (username: string, password: string): boolean => {
    const foundUser = allUsers.find(u => u.username === username && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('waterops_user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const register = (userData: Omit<User, 'id'>): boolean => {
    if (allUsers.some(u => u.username === userData.username)) {
      return false;
    }
    const newUser = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setAllUsers(prev => [...prev, newUser]);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('waterops_user');
  };

  const switchUser = (userId: string) => {
    login(userId);
  };

  return (
    <AuthContext.Provider value={{ user, allUsers, login, loginWithCredentials, register, logout, switchUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

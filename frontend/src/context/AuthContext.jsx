/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import supabase from '../lib/supabase';
import { fetchProfileByUserId } from '../services/profileService';
import { ROLES, isAdminRole, isCustomerRole } from '../constants/roles';

export const AuthContext = createContext(null);

const redirectForRole = (role) => (isAdminRole(role) ? '/admin' : '/dashboard');

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadProfile = useCallback(async (userId) => {
    try {
      const data = await fetchProfileByUserId(userId);
      setProfile(data);
      return data;
    } catch {
      setProfile(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const { data: { session: currentSession } } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(currentSession);
      if (currentSession?.user) {
        await loadProfile(currentSession.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    };

    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, currentSession) => {
      setSession(currentSession);
      if (currentSession?.user) {
        await loadProfile(currentSession.user.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  const login = async (email, password, options = {}) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;

    const { data: { session: newSession } } = await supabase.auth.getSession();
    if (!newSession?.user) throw new Error('Login succeeded but no session was created.');

    const prof = await loadProfile(newSession.user.id);
    if (!prof) throw new Error('Profile not found. Run supabase/schema.sql and ensure your user has a profile row.');

    const destination = options.redirectTo || redirectForRole(prof.role);
    navigate(destination);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setProfile(null);
    navigate('/login');
  };

  const value = {
    session,
    user: session?.user ?? null,
    profile,
    role: profile?.role ?? null,
    isAuthenticated: Boolean(session),
    isAdmin: isAdminRole(profile?.role),
    isCustomer: isCustomerRole(profile?.role),
    loading,
    login,
    logout,
    refreshProfile: () => (session?.user ? loadProfile(session.user.id) : Promise.resolve(null)),
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream text-dark-green font-bold">
        Loading...
      </div>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { ROLES };

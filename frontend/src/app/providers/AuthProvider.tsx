import { clearAuth, setAuth } from '@features/auth/model/authSlice';
import { baseUrl, UserPaths } from '@shared/api/apiPaths';
import { useAppDispatch } from '@shared/hooks/useAppDispatch';
import { Loader } from '@shared/ui/Loader';
import axios from 'axios';
import React, { useEffect, useState } from 'react';

interface Props {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<Props> = ({ children }) => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) throw new Error('No token');

        const res = await axios.get(baseUrl + UserPaths.CURRENT, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success) {
          dispatch(setAuth({ user: res.data.data, token }));
        } else {
          localStorage.removeItem('token');
          dispatch(clearAuth());
        }
      } catch {
        localStorage.removeItem('token');
        dispatch(clearAuth());
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [dispatch]);

  if (loading) return <Loader />;

  return <>{children}</>;
};

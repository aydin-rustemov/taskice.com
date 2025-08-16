"use client";
import { useEffect } from 'react';
import { useAuth } from '@/provider/auth/AuthProvider';
import { useRouter } from 'next/navigation';
import FullScreenLoader from '@/components/ui/FullScreenLoader'; 
import { Sidebar } from '@/components/Dashboard/Sidebar/Sidebar';

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const {isAuthenticated, isLoading, checkAuthStatus } = useAuth();
  const router = useRouter();

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  useEffect(() => {
    
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return <FullScreenLoader />;
  }

  return <div className='flex flex-row'>
  <div className='h-screen'><Sidebar/></div>
  
  {children}
  </div>;
}
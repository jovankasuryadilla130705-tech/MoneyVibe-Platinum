import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from './useAuth';

export function useTransaksi() {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTransaksi = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const { data: res, error: err } = await supabase
        .from('transaksi')
        .select('*')
        .eq('user_id', user?.id)
        .order('tanggal', { ascending: false });
      
      if (err) throw err;
      setData(res);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (user?.id) {
      fetchTransaksi();
    }
  }, [fetchTransaksi, user?.id]);

  const createTransaksi = async (transaksi) => {
    setLoading(true);
    try {
      const { error: err } = await supabase
        .from('transaksi')
        .insert([{ ...transaksi, user_id: user?.id }]); 
      
      if (err) throw err;
      await fetchTransaksi(); 
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const deleteById = async (id) => {
    setLoading(true);
    try {
      const { error: err } = await supabase
        .from('transaksi')
        .delete()
        .eq('id', id);
      
      if (err) throw err;
      await fetchTransaksi();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, createTransaksi, deleteById, refresh: fetchTransaksi };
}

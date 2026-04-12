import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';

export function useTransaksi() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTransaksi = useCallback(async () => {
    setLoading(true);
    try {
      const { data: res, error: err } = await supabase
        .from('transaksi')
        .select('*')
        .order('tanggal', { ascending: false });
      
      if (err) throw err;
      setData(res);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransaksi();
  }, [fetchTransaksi]);

  const createTransaksi = async (transaksi) => {
    setLoading(true);
    try {
      const { error: err } = await supabase
        .from('transaksi')
        .insert([transaksi]); 
      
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

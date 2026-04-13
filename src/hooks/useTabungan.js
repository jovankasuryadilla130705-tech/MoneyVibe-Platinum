import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from './useAuth';

export function useTabungan() {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTabungan = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const { data: res, error: err } = await supabase
        .from('tabungan')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });
      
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
      fetchTabungan();
    }
  }, [fetchTabungan, user?.id]);

  const createTabungan = async (tabungan) => {
    setLoading(true);
    try {
      const { error: err } = await supabase
        .from('tabungan')
        .insert([{ ...tabungan, user_id: user?.id }]); 
      
      if (err) throw err;
      await fetchTabungan();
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
        .from('tabungan')
        .delete()
        .eq('id', id);
      
      if (err) throw err;
      await fetchTabungan();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const tambahSetoran = async (id, jumlah) => {
    setLoading(true);
    try {
      const current = data.find(t => t.id === id);
      if (!current) throw new Error("Tabungan tidak ditemukan");
      
      const newTerkumpul = Number(current.terkumpul) + Number(jumlah);
      
      const { error: err } = await supabase
        .from('tabungan')
        .update({ terkumpul: newTerkumpul })
        .eq('id', id);
      
      if (err) throw err;
      await fetchTabungan();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, createTabungan, deleteById, tambahSetoran, refresh: fetchTabungan };
}

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';

export function useTagihan() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTagihan = useCallback(async () => {
    setLoading(true);
    try {
      // Diurutkan berdasarkan sudah dibayar (salah = false muncul lebih dulu) 
      // dan kemudian berdasarkan jatuh_tempo terdekat.
      const { data: res, error: err } = await supabase
        .from('tagihan')
        .select('*')
        .order('sudah_dibayar', { ascending: true })
        .order('jatuh_tempo', { ascending: true });
      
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
    fetchTagihan();
  }, [fetchTagihan]);

  const createTagihan = async (tagihan) => {
    setLoading(true);
    try {
      const { error: err } = await supabase
        .from('tagihan')
        .insert([tagihan]); 
      
      if (err) throw err;
      await fetchTagihan();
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
        .from('tagihan')
        .delete()
        .eq('id', id);
      
      if (err) throw err;
      await fetchTagihan();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const toggleBayar = async (id) => {
    setLoading(true);
    try {
      const current = data.find(t => t.id === id);
      if (!current) throw new Error("Tagihan tidak ditemukan");
      
      const { error: err } = await supabase
        .from('tagihan')
        .update({ sudah_dibayar: !current.sudah_dibayar })
        .eq('id', id);
      
      if (err) throw err;
      await fetchTagihan();
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, createTagihan, deleteById, toggleBayar, refresh: fetchTagihan };
}

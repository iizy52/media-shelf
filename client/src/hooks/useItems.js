import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/client.js';

export function useItems(type, sortConfig) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.getItems(type, sortConfig.field, sortConfig.order);
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [type, sortConfig.field, sortConfig.order]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const createItem = useCallback(async (data) => {
    const { data: created } = await api.createItem(type, data);
    await refresh();
    return created;
  }, [type, refresh]);

  const updateItem = useCallback(async (id, data) => {
    const { data: updated } = await api.updateItem(type, id, data);
    await refresh();
    return updated;
  }, [type, refresh]);

  const deleteItem = useCallback(async (id) => {
    await api.deleteItem(type, id);
    await refresh();
  }, [type, refresh]);

  return { items, loading, error, createItem, updateItem, deleteItem, refresh };
}

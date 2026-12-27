'use client';
import { useEffect, useState } from 'react';
const KEY = 'pm-cart';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
export function useCart() {
  const [items, setItems] = useState([]);
  useEffect(() => setItems(read()), []);
  const save = (n) => { setItems(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {} };
  return { items,
    add: (p) => items.some((i) => i._id === p._id) || save([...items, { _id: p._id, name: p.name, thumbnail: p.thumbnail, price: p.price, final: p.discountPrice ?? p.price }]),
    remove: (id) => save(items.filter((i) => i._id !== id)), clear: () => save([]) };
}

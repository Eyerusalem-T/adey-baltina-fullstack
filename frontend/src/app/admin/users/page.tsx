'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    api.get('/users').then(setUsers);
  }, []);

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Users</h1>
      <div className="card-surface rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-sage text-xs uppercase">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Role</th>
              <th className="p-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-[var(--border)]">
                <td className="p-3 font-medium">{u.fullName}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.phone || '—'}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${u.role === 'ADMIN' ? 'bg-saffron/30' : 'bg-sage/20'}`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-3 text-sage">{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-sage">No users yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

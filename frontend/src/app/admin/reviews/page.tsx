'use client';

import { useEffect, useState } from 'react';
import { Star, Trash2 } from 'lucide-react';
import { api } from '@/lib/api';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);

const load = () => {
  api.get("/whatever").then(setReviews);
};
useEffect(() => {
  load();
}, []);

  const remove = async (id: string) => {
    if (!confirm('Delete this review?')) return;
    await api.delete(`/reviews/${id}`);
    load();
  };

  return (
    <div>
      <h1 className="font-display text-3xl mb-6">Reviews</h1>
      <div className="space-y-3">
        {reviews.map((r) => (
          <div key={r.id} className="card-surface rounded-2xl p-4 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="flex text-saffron">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < r.rating ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <span className="text-sm font-semibold">{r.product?.name}</span>
              </div>
              <p className="text-sm text-[var(--text-muted)]">{r.comment || <em>No comment</em>}</p>
              <p className="text-xs text-sage mt-1">by {r.user?.fullName} · {new Date(r.createdAt).toLocaleDateString()}</p>
            </div>
            <button onClick={() => remove(r.id)} className="text-berbere p-2 hover:opacity-70 shrink-0"><Trash2 size={16} /></button>
          </div>
        ))}
        {reviews.length === 0 && <p className="text-sage">No reviews yet.</p>}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export default function ProductReviews({
  productId,
  initialReviews,
}: {
  productId: string;
  initialReviews: any[];
}) {
  const { user } = useAuth();
  const router = useRouter();
  const [reviews, setReviews] = useState(initialReviews || []);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const average = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(
        1,
      )
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return router.push("/login");
    if (rating === 0) {
      setError("Please select a star rating");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const saved = await api.post("/reviews", { productId, rating, comment });
      // Replace an existing review by this user, or add a new one
      setReviews((prev) => {
        const withoutMine = prev.filter((r) => r.userId !== saved.userId);
        return [{ ...saved, user }, ...withoutMine];
      });
      setRating(0);
      setComment("");
    } catch (err: any) {
      setError(err.message || "Could not submit your review");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-16">
      <div className="flex items-center gap-3 mb-6">
        <h2 className="font-display text-2xl">Reviews</h2>
        {average && (
          <span className="flex items-center gap-1 text-sm text-saffron font-semibold">
            <Star size={16} fill="currentColor" /> {average} ({reviews.length})
          </span>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="card-surface rounded-2xl p-5 mb-8"
      >
        <p className="font-semibold mb-2 text-sm">
          {user ? "Leave a review" : "Sign in to leave a review"}
        </p>
        <div className="flex gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              aria-label={`Rate ${star} stars`}
            >
              <Star
                size={22}
                className="text-saffron"
                fill={(hoverRating || rating) >= star ? "currentColor" : "none"}
              />
            </button>
          ))}
        </div>
        <textarea
          placeholder="Share your thoughts about this product (optional)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-[var(--border)] bg-transparent px-3 py-2 text-sm mb-3"
        />
        {error && <p className="text-berbere text-sm mb-2">{error}</p>}
        <button
          disabled={busy}
          type="submit"
          className="bg-forest text-ivory px-5 py-2 rounded-full text-sm font-semibold hover:bg-saffron hover:text-ink transition-colors disabled:opacity-60"
        >
          {busy ? "Submitting…" : user ? "Submit review" : "Sign in to review"}
        </button>
      </form>

      <div className="space-y-4">
        {reviews.length === 0 && (
          <p className="text-sage text-sm">No reviews yet — be the first!</p>
        )}
        {reviews.map((r) => (
          <div key={r.id} className="border-b border-[var(--border)] pb-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="flex text-saffron">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < r.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold">
                {r.user?.fullName || "Customer"}
              </span>
              <span className="text-xs text-sage">
                {new Date(r.createdAt).toLocaleDateString()}
              </span>
            </div>
            {r.comment && (
              <p className="text-sm text-[var(--text-muted)]">{r.comment}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

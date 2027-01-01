"use client";

import { useState, useEffect, useRef } from "react";
import type { Firestore } from "firebase/firestore";
import { Heart } from "lucide-react";

type FirestoreModule = typeof import("firebase/firestore");

const LikeButton = () => {
  const [likes, setLikes] = useState<number | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Set once Firebase has loaded and the visitor is signed in anonymously
  const session = useRef<{ db: Firestore; firestore: FirestoreModule; uid: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    const connect = async () => {
      const [{ db, auth, isFirebaseConfigured }, firestore, { onAuthStateChanged, signInAnonymously }] =
        await Promise.all([
          import("../firebase"),
          import("firebase/firestore"),
          import("firebase/auth"),
        ]);
      if (cancelled) return;

      // Fallback to localStorage if Firebase is not configured
      if (!isFirebaseConfigured || !auth || !db) {
        setIsLiked(localStorage.getItem("websiteIsLiked") === "true");
        return;
      }

      const { doc, getDoc, onSnapshot } = firestore;

      cleanups.push(
        onAuthStateChanged(auth, async (user) => {
          if (!user) {
            signInAnonymously(auth).catch(console.error);
            return;
          }
          session.current = { db, firestore, uid: user.uid };
          const userLike = await getDoc(doc(db, "userLikes", user.uid));
          if (userLike.exists() && userLike.data().hasLiked) setIsLiked(true);
        }),
        // Listen for realtime updates from Firestore
        onSnapshot(doc(db, "likes", "counter"), (snapshot) => {
          if (snapshot.exists()) setLikes(Math.max(0, snapshot.data().likes));
        })
      );
    };

    // Firebase is the largest script on the site, so load it once the page is idle
    const start = () => {
      connect().catch(console.error);
    };
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 4000 });
      cleanups.push(() => window.cancelIdleCallback(id));
    } else {
      const id = setTimeout(start, 1500);
      cleanups.push(() => clearTimeout(id));
    }

    return () => {
      cancelled = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  const handleLike = async () => {
    if (isProcessing || isLiked) return;

    // Optimistic Update
    const previousLikes = likes;
    setLikes((prev) => (prev === null ? prev : prev + 1));
    setIsLiked(true);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);

    if (!session.current) {
      localStorage.setItem("websiteIsLiked", "true");
      return;
    }

    const { db, firestore, uid } = session.current;
    const { doc, increment, setDoc } = firestore;

    try {
      setIsProcessing(true);

      // Update global counter (using setDoc with merge so it creates the document if not yet initialized)
      await setDoc(doc(db, "likes", "counter"), { likes: increment(1) }, { merge: true });

      // Record that this specific user has liked it
      await setDoc(doc(db, "userLikes", uid), { hasLiked: true });
    } catch (error) {
      console.error("Error updating likes:", error);
      // Rollback on error
      setLikes(previousLikes);
      setIsLiked(false);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={handleLike}
        disabled={isProcessing || isLiked}
        className={`
          group relative h-10 px-4 flex items-center justify-center gap-2
          rounded-full transition-all duration-300 ease-in-out border bg-[var(--card-bg)] shadow-sm
          ${
            isLiked
              ? "border-sec/60 text-[var(--sec)] cursor-default shadow-[0_0_15px_-4px_rgba(34,211,238,0.3)]"
              : "border-[var(--white-icon-tr)] text-[var(--white-icon)] hover:text-[var(--white)] hover:border-sec/50 hover:scale-[1.02] cursor-pointer"
          }
          ${isAnimating ? "animate-heart-pulse" : ""}
        `}
      >
        <Heart
          className={`size-4 transition-all duration-300 ${
            isLiked
              ? "fill-[var(--sec)] text-[var(--sec)] scale-110"
              : "text-[var(--white-icon)] group-hover:text-pink-500 group-hover:scale-110"
          }`}
        />
        <span className="text-xs font-medium text-[var(--white)]">
          {likes !== null ? `${likes} Likes` : isLiked ? "Liked" : "Like Portfolio"}
        </span>
      </button>
    </div>
  );
};

export default LikeButton;

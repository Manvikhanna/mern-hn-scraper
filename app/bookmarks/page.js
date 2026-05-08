"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LoadingState from "@/components/LoadingState";
import StoryCard from "@/components/StoryCard";
import { useAuth } from "@/context/AuthContext";
import { apiRequest, getAuthHeader } from "@/lib/clientApi";

export default function BookmarksPage() {
  const router = useRouter();
  const { token, isReady } = useAuth();
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isReady) {
      return;
    }

    if (!token) {
      router.push("/login");
      return;
    }

    async function fetchBookmarks() {
      try {
        setLoading(true);
        setError("");

        const response = await apiRequest("/api/stories?bookmarked=true", {
          headers: getAuthHeader()
        });

        setStories(response.stories);
      } catch (requestError) {
        setError(requestError.message || "Failed to load bookmarks.");
      } finally {
        setLoading(false);
      }
    }

    fetchBookmarks();
  }, [isReady, router, token]);

  async function handleBookmarkToggle(storyId) {
    const response = await apiRequest(`/api/stories/${storyId}/bookmark`, {
      method: "POST",
      headers: getAuthHeader()
    });

    if (!response.isBookmarked) {
      setStories((currentStories) => currentStories.filter((story) => story._id !== storyId));
    }
  }

  if (!isReady || loading) {
    return <LoadingState label="Loading bookmarks..." />;
  }

  return (
    <section className="stack-lg">
      <div className="hero-card slim">
        <div>
          <p className="eyebrow">Protected page</p>
          <h1>Your bookmarks</h1>
          <p className="hero-copy">Only authenticated users can view and manage this list.</p>
        </div>
      </div>

      {error ? <p className="status-card error">{error}</p> : null}
      {!error && stories.length === 0 ? (
        <p className="status-card">No bookmarks yet. Save a story from the home page.</p>
      ) : null}

      <div className="story-grid">
        {stories.map((story) => (
          <StoryCard key={story._id} story={story} onBookmarkToggle={handleBookmarkToggle} />
        ))}
      </div>
    </section>
  );
}

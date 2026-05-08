"use client";

import { useEffect, useState } from "react";
import StoryCard from "@/components/StoryCard";
import Pagination from "@/components/Pagination";
import LoadingState from "@/components/LoadingState";
import { apiRequest, getAuthHeader } from "@/lib/clientApi";

export default function HomePage() {
  const [stories, setStories] = useState([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStories() {
      try {
        setLoading(true);
        setError("");

        const response = await apiRequest(`/api/stories?page=${page}&limit=10`, {
          headers: getAuthHeader()
        });

        setStories(response.stories);
        setPagination(response.pagination);
      } catch (requestError) {
        setError(requestError.message || "Failed to load stories.");
      } finally {
        setLoading(false);
      }
    }

    fetchStories();
  }, [page]);

  async function handleBookmarkToggle(storyId) {
    const response = await apiRequest(`/api/stories/${storyId}/bookmark`, {
      method: "POST",
      headers: getAuthHeader()
    });

    setStories((currentStories) =>
      currentStories.map((story) =>
        story._id === storyId ? { ...story, isBookmarked: response.isBookmarked } : story
      )
    );
  }

  return (
    <section className="stack-lg">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Daily feed</p>
          <h1>Top Hacker News stories, scraped and saved.</h1>
          <p className="hero-copy">
            Browse the freshest top ten posts, authenticate, and keep a private bookmark list
            synced through the backend API.
          </p>
        </div>
      </div>

      {loading ? <LoadingState label="Loading stories..." /> : null}
      {error ? <p className="status-card error">{error}</p> : null}

      {!loading && !error ? (
        <>
          <div className="story-grid">
            {stories.map((story) => (
              <StoryCard key={story._id} story={story} onBookmarkToggle={handleBookmarkToggle} />
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPages={pagination.pages}
            onPageChange={(nextPage) => setPage(nextPage)}
          />
        </>
      ) : null}
    </section>
  );
}

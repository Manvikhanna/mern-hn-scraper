"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function StoryCard({ story, onBookmarkToggle }) {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleToggle() {
    if (!token) {
      setError("Login required to manage bookmarks.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await onBookmarkToggle(story._id);
    } catch (toggleError) {
      setError(toggleError.message || "Failed to update bookmark.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <article className="story-card">
      <div>
        <div className="story-chip">{story.points} points</div>
        <h3>
          <a
            className="story-link"
            href={story.url}
            target="_blank"
            rel="noreferrer"
            title={story.title}
          >
            {story.title}
          </a>
        </h3>
      </div>

      <div className="story-meta">
        <span>by {story.author}</span>
        <span>{new Date(story.postedAt).toLocaleString()}</span>
      </div>

      <div className="story-footer">
        <span className="story-url">{story.url}</span>
        <button type="button" className="button-ghost" onClick={handleToggle} disabled={loading}>
          {story.isBookmarked ? "Remove bookmark" : "Bookmark"}
        </button>
      </div>

      {error ? <p className="status-card error">{error}</p> : null}
    </article>
  );
}

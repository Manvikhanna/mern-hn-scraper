import { connectToDatabase } from "@/lib/db";
import Story from "@/models/Story";

function attachBookmarkState(story, userId) {
  const storyObject = story.toObject();
  const bookmarkIds = storyObject.bookmarks.map((bookmarkId) => bookmarkId.toString());

  return {
    ...storyObject,
    isBookmarked: userId ? bookmarkIds.includes(userId.toString()) : false,
    bookmarks: undefined
  };
}

export async function getStories({ page = 1, limit = 10, userId, bookmarked = false }) {
  await connectToDatabase();

  const safePage = Math.max(Number(page) || 1, 1);
  const safeLimit = Math.max(Number(limit) || 10, 1);
  const query = bookmarked && userId ? { bookmarks: userId } : {};

  const [stories, total] = await Promise.all([
    Story.find(query)
      .sort({ points: -1, postedAt: -1 })
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit),
    Story.countDocuments(query)
  ]);

  return {
    stories: stories.map((story) => attachBookmarkState(story, userId)),
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      pages: Math.max(Math.ceil(total / safeLimit), 1)
    }
  };
}

export async function getStoryById(id, userId) {
  await connectToDatabase();

  const story = await Story.findById(id);

  if (!story) {
    throw new Error("Story not found.");
  }

  return attachBookmarkState(story, userId);
}

export async function toggleBookmark(storyId, userId) {
  await connectToDatabase();

  const story = await Story.findById(storyId);

  if (!story) {
    throw new Error("Story not found.");
  }

  const alreadyBookmarked = story.bookmarks.some(
    (bookmarkUserId) => bookmarkUserId.toString() === userId.toString()
  );

  if (alreadyBookmarked) {
    story.bookmarks = story.bookmarks.filter(
      (bookmarkUserId) => bookmarkUserId.toString() !== userId.toString()
    );
  } else {
    story.bookmarks.push(userId);
  }

  await story.save();

  return {
    isBookmarked: !alreadyBookmarked
  };
}

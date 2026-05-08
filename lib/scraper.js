import axios from "axios";
import * as cheerio from "cheerio";
import { parseRelativeTime } from "@/lib/time";
import { connectToDatabase } from "@/lib/db";
import Story from "@/models/Story";

const HN_URL = "https://news.ycombinator.com";

export async function scrapeTopStories() {
  await connectToDatabase();

  const { data } = await axios.get(HN_URL, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  const $ = cheerio.load(data);
  const storyRows = $("tr.athing").slice(0, 10).toArray();
  const stories = [];

  for (const row of storyRows) {
    const element = $(row);
    const subtextRow = element.next();
    const title = element.find(".titleline > a").text().trim();
    const relativeUrl = element.find(".titleline > a").attr("href") || "";
    const url = relativeUrl.startsWith("item?") ? `${HN_URL}/${relativeUrl}` : relativeUrl;
    const pointsText = subtextRow.find(".score").text().trim();
    const points = Number(pointsText.replace(/\D/g, "")) || 0;
    const author = subtextRow.find(".hnuser").text().trim() || "Unknown";
    const postedText = subtextRow.find(".age").text().trim();
    const postedAt = parseRelativeTime(postedText);
    const storyId = element.attr("id");

    if (!title || !storyId) {
      continue;
    }

    const storyPayload = {
      hackerNewsId: storyId,
      title,
      url,
      points,
      author,
      postedAt,
      lastScrapedAt: new Date()
    };

    const savedStory = await Story.findOneAndUpdate(
      { hackerNewsId: storyId },
      storyPayload,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    stories.push(savedStory);
  }

  return stories;
}

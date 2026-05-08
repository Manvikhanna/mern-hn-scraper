import mongoose, { Schema } from "mongoose";

const storySchema = new Schema(
  {
    hackerNewsId: {
      type: String,
      required: true,
      unique: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    url: {
      type: String,
      required: true
    },
    points: {
      type: Number,
      default: 0
    },
    author: {
      type: String,
      required: true
    },
    postedAt: {
      type: Date,
      required: true
    },
    bookmarks: [
      {
        type: Schema.Types.ObjectId,
        ref: "User"
      }
    ],
    lastScrapedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const Story = mongoose.models.Story || mongoose.model("Story", storySchema);

export default Story;

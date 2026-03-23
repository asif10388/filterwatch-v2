import axios from "axios";

interface PlaylistItem {
  url: string;
  title: string;
  videoId: string;
  thumbnail?: string;
  publishedAt: string;
  description: string;
}

export const getUploadsPlaylistId = async (forHandle: string) => {
  const API_KEY = process.env.YOUTUBE_API_KEY;
  if (!API_KEY) throw new Error("YOUTUBE_API_KEY is required");

  const response = await axios.get("https://www.googleapis.com/youtube/v3/channels", {
    params: {
      key: API_KEY,
      forHandle: `@${forHandle}`,
      part: "contentDetails",
    },
  });

  const channel = response.data.items[0];
  return channel.contentDetails.relatedPlaylists.uploads;
};

export const getAllVideosFromPlaylist = async (playlistId: string) => {
  const videos = [];
  let nextPageToken = null;

  const API_KEY = process.env.YOUTUBE_API_KEY;
  if (!API_KEY) throw new Error("YOUTUBE_API_KEY is required");

  do {
    const response: any = await axios.get("https://www.googleapis.com/youtube/v3/playlistItems", {
      params: {
        playlistId,
        key: API_KEY,
        maxResults: 50,
        part: "snippet,contentDetails",
        pageToken: nextPageToken || undefined,
      },
    });

    const items = response.data.items.map((item: any) => ({
      title: item.snippet.title,
      videoId: item.contentDetails.videoId,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails?.high?.url,
      publishedAt: item.contentDetails.videoPublishedAt,
      url: `https://www.youtube.com/watch?v=${item.contentDetails.videoId}`,
    }));

    videos.push(...items);
    nextPageToken = response.data.nextPageToken;
  } while (nextPageToken);

  return videos;
};

export function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace("www.", "");

    if (host === "youtu.be") {
      const id = parsed.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname === "/watch") {
        const id = parsed.searchParams.get("v");
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }

      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }

      if (parsed.pathname.startsWith("/embed/")) {
        const id = parsed.pathname.split("/")[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
    }

    return null;
  } catch {
    return null;
  }
}

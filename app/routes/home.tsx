import * as schema from "~/database/schema";
import { database } from "~/database/context";

import type { Route } from "./+types/home";
import { HomeComponent } from "@/components/home";
import { generateText, type ModelMessage } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { getAllVideosFromPlaylist, getUploadsPlaylistId } from "@/components/home/utils";

export const SYSTEM_PROMPT = `You are a helpful AI assistant. You provide clear, accurate, and concise responses to user questions.

Guidelines:
- Be direct and helpful
- If you don't know something, say so honestly
- Provide explanations when they add value
- Stay focused on the user's actual question`;

export const USER_PROMPT = `List the top 5 educational Youtube channels for learning Machine Learning and Generative AI. Provide the answer in a concise list format without any additional explanations or commentary. Generate them as a JSON array of objects with "name", and "url" properties. JUST GIVE A JSON STRING. DO NOT INCLUDE ANY OTHER TEXT like \`\`\`json\`\`\`\. Example output format:
[
	{
		"name": "Andrej Karpathy",
		"url": "https://www.youtube.com/@AndrejKarpathy"
	},
	{
		"name": "3Blue1Brown",
		"url": "https://www.youtube.com/@3blue1brown"
	}
]`;

export function meta({}: Route.MetaArgs) {
  return [{ title: "FilterWatch" }, { name: "description", content: "Your focused learning path" }];
}

export async function loader({ context }: Route.LoaderArgs) {
  const db = database();

  const channels = await db.query.channels.findMany({
    columns: {
      id: true,
      url: true,
      name: true,
      forHandle: true,
    },
  });

  const randomChannel = channels[Math.floor(Math.random() * channels.length)];
  console.log("Random channel from DB:", randomChannel);

  const uploadsPlaylistId = await getUploadsPlaylistId(randomChannel.forHandle);
  const videos = await getAllVideosFromPlaylist(uploadsPlaylistId);

  const randomVideo = videos[Math.floor(Math.random() * videos.length)];
  console.log("Random video from uploads:", randomVideo);

  return {
    url: randomVideo.url,
    title: randomVideo.title,
    thumbnail: randomVideo.thumbnail,
    description: randomVideo.description,
  };

  //   const MODEL_NAME = "google/gemini-2.5-flash";

  //   const openrouter = createOpenRouter({
  //     apiKey: process.env.OPENROUTER_API_KEY,
  //   });

  //   const { text } = await generateText({
  //     prompt: USER_PROMPT,
  //     system: SYSTEM_PROMPT,
  //     model: openrouter(MODEL_NAME),
  //   });

  //   console.log(JSON.parse(text));
  //   return { message: text };
}

export default function Home({ actionData, loaderData }: Route.ComponentProps) {
  return <HomeComponent video={loaderData} />;
}

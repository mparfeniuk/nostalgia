import { init } from "@instantdb/react";

// InstantDB schema
type Schema = {
  thoughts: {
    id: string;
    placeId: string;
    text: string;
    createdAt: number;
  };
};

// You'll need to replace these with your actual InstantDB app ID and API key
// Get them from https://instantdb.com
const APP_ID = import.meta.env.VITE_INSTANTDB_APP_ID || "";
const API_KEY = import.meta.env.VITE_INSTANTDB_API_KEY || "";

export const db = init<Schema>({
  appId: APP_ID,
  apiKey: API_KEY,
});


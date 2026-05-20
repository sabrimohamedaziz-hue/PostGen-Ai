import { GeneratedPost } from "./generator";

const STORAGE_KEY = "postgen_history";

export function savePostToHistory(post: GeneratedPost) {
  const history = getPostHistory();
  const newHistory = [post, ...history].slice(0, 10); // Keep last 10
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
}

export function getPostHistory(): GeneratedPost[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function clearPostHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

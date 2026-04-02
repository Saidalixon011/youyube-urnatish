const API_KEY = "AIzaSyBemK2KuI5xBcE_ZSaBRrm4fSQeDfxO0oQ";

export const fetchVideos = async (query = "trending", maxResults = 20) => {
  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=${maxResults}&q=${query}&key=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.items) return [];
    return data.items
      .filter((v) => v.id?.videoId)
      .map((v) => ({
        id: v.id.videoId,
        snippet: v.snippet,


        channelTitle: v.snippet.title,
        description: v.snippet.description,
        channelAvatar: v.snippet.thumbnails?.default?.url,
      }));
  } catch (err) {
    console.error("API Error:", err);
    return [];
  }
};
export default { fetchVideos };
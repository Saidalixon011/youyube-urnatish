const API_KEY = "AIzaSyBemK2KuI5xBcE_ZSaBRrm4fSQeDfxO0oQ";

export const fetchVideos = async (query = "trending", maxResults = 20) => {
  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=${maxResults}&q=${encodeURIComponent(query)}&key=${API_KEY}`;
    
    const res = await fetch(url);
    const data = await res.json();

    if (!data.items) {
      console.warn("Ma'lumot topilmadi yoki API limit tugagan:", data.error?.message);
      return [];
    }

    return data.items
      .filter((v) => v.id?.videoId)
      .map((v) => ({
        id: v.id.videoId,
        title: v.snippet.title, // Videoning sarlavhasi
        description: v.snippet.description,
        thumbnail: v.snippet.thumbnails?.high?.url || v.snippet.thumbnails?.default?.url,
        channelTitle: v.snippet.channelTitle, // Kanal nomi mana bu yerda bo'ladi
        publishTime: v.snippet.publishTime,
      }));
  } catch (err) {
    console.error("API Error:", err);
    return [];
  }
};

// Default eksportni bitta obyekt ko'rinishida yoki alohida qilish mumkin
export default fetchVideos;
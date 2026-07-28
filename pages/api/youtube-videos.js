export default async function handler(req, res) {
  const CHANNEL_HANDLE = 'tenemosquehablar_co';
  const API_KEY = process.env.YOUTUBE_API_KEY;
  const MAX_RESULTS = 6;

  try {
    // First, get the channel ID using the channel handle
    const channelHandleResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${CHANNEL_HANDLE}&type=channel&key=${API_KEY}`
    );
    const channelHandleData = await channelHandleResponse.json();

    if (!channelHandleData.items || channelHandleData.items.length === 0) {
      return res.status(404).json({ error: 'Channel not found' });
    }

    const channelId = channelHandleData.items[0].id.channelId;

    // Then, get the channel's uploads playlist ID
    const channelResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${channelId}&key=${API_KEY}`
    );
    const channelData = await channelResponse.json();
    
    if (!channelData.items || channelData.items.length === 0) {
      return res.status(404).json({ error: 'Channel not found' });
    }

    const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;

    // Then, get the videos from the uploads playlist
    const videosResponse = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=${MAX_RESULTS}&key=${API_KEY}`
    );
    const videosData = await videosResponse.json();

    if (!videosData.items || videosData.items.length === 0) {
      return res.status(200).json({ items: [] });
    }

    // Transform the data to match the expected structure
    const transformedVideos = videosData.items.map(item => ({
      id: { videoId: item.snippet.resourceId.videoId },
      snippet: {
        title: item.snippet.title,
        publishedAt: item.snippet.publishedAt,
        thumbnails: item.snippet.thumbnails
      }
    }));

    res.status(200).json({ items: transformedVideos });
  } catch (error) {
    console.error('Error fetching YouTube data:', error);
    res.status(500).json({ error: 'Error fetching YouTube data' });
  }
} 
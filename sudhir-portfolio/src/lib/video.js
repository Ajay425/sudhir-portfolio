// Pulls the file id out of any Google Drive "file/d/<id>/..." or "?id=<id>" link.
export function getDriveId(url = "") {
  const match = url.match(/\/file\/d\/([^/?#]+)/) || url.match(/[?&]id=([^&#]+)/);
  return match ? match[1] : null;
}

function getYouTubeId(url = "") {
  const match = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([\w-]{11})/);
  return match ? match[1] : null;
}

// Works out how to play a video entry. Supports:
//   src:  a direct video file (local import or .mp4 URL) -> native <video>
//   link: a Google Drive or YouTube link                 -> embedded iframe
export function getEmbed(video) {
  if (video.src) return { type: "file", url: video.src };
  const driveId = getDriveId(video.link);
  if (driveId) return { type: "iframe", url: `https://drive.google.com/file/d/${driveId}/preview` };
  const ytId = getYouTubeId(video.link);
  if (ytId) return { type: "iframe", url: `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0` };
  return null;
}

import { useEffect, useRef, useState } from "react";
import { Sheet, SheetContent } from "../ui/sheet";
import { ExternalLinkIcon, MaximizeIcon, XIcon, LayersIcon } from "lucide-react";
import { getEmbed, getDriveId } from "../../lib/video";

// To add a video, copy a block below and paste your link.
//   link:  a Google Drive link (shared as "Anyone with the link") or a YouTube link
//   title: optional name shown under the video
//   tools: optional list of tools used
const videos = [
  // Hidden for now (only the Mahabharata Series is showing). Remove the // to bring one back.
  // {
  //   title: "Jailer",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1e6z9BcEVvCUmJW9II1OldL_Tmmq4ZYdH/view?usp=sharing",
  // },
  // {
  //   title: "Jailer Title Card",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1n8fZ0tIeEWpcqEHmxgUVaCo7fucmNIU4/view?usp=sharing",
  // },
  // {
  //   title: "Kalki Entry",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1wP67BkVFaRGc7N6zSQj7w9umiuBhUccF/view?usp=sharing",
  // },
  // {
  //   title: "Love and War Entry",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1cy4fqVipdtRmEzXy9f3qgpFzrOfEmBTV/view?usp=sharing",
  // },
  // Waiting for their real links (the link they had was the Jailer video).
  // {
  //   title: "Arrival of Rama",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1e6z9BcEVvCUmJW9II1OldL_Tmmq4ZYdH/view?usp=sharing",
  // },
  // {
  //   title: "Formula 1",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1e6z9BcEVvCUmJW9II1OldL_Tmmq4ZYdH/view?usp=sharing",
  // },
  // {
  //   title: "Hanuman Video",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1e6z9BcEVvCUmJW9II1OldL_Tmmq4ZYdH/view?usp=sharing",
  // },
  // Hidden for now. Remove the // in front of these lines to bring them back.
  // {
  //   title: "",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1xQboJUFINJT9LR_4wO1EeOxZSpH0TyFL/view?usp=sharing",
  // },
  // {
  //   title: "",
  //   tools: [],
  //   link: "https://drive.google.com/file/d/1w2HBANlakGSesGsxfbFrK8ioVdbdVznk/view?usp=sharing",
  // },
  // add next video here
];

// Series show as one card in the grid. Clicking it opens a panel with every video in the series.
//   cover: optional image for the card; if left out, the first video's Drive thumbnail is used
const series = [
  {
    title: "Mahabharata Series",
    videos: [
      {
        title: "Arjuna Entry",
        tools: [],
        // Same Drive file as the Jailer link sent earlier; check it plays Arjuna Entry
        link: "https://drive.google.com/file/d/1e6z9BcEVvCUmJW9II1OldL_Tmmq4ZYdH/view?usp=sharing",
      },
      {
        title: "Bheema Entry",
        tools: [],
        link: "https://drive.google.com/file/d/1lE-8YLkbTSBuPUX6uxRISJzSTXhfKipk/view?usp=sharing",
      },
      {
        title: "Kalki Entry",
        tools: [],
        link: "https://drive.google.com/file/d/1wP67BkVFaRGc7N6zSQj7w9umiuBhUccF/view?usp=sharing",
      },
      {
        title: "Karna Entry",
        tools: [],
        link: "https://drive.google.com/file/d/1Zcp8pw5ODpFhNadSS2lEBTvCU6BuUAQ-/view?usp=sharing",
      },
      {
        title: "Krishna Entry",
        tools: [],
        link: "https://drive.google.com/file/d/12x_9Y2HBq4anKTOp9kAEnOYb9VkPm1-V/view?usp=sharing",
      },
      {
        title: "Story of Mahabharata",
        tools: [],
        link: "https://drive.google.com/file/d/1TqiILrm2PJE8A03Fpis204XIwdkV7hYM/view?usp=sharing",
      },
      {
        title: "World of Mahabharata",
        tools: [],
        link: "https://drive.google.com/file/d/1pONh0Da1SleVqWFZ0NRYxsAyhZToQFBp/view?usp=sharing",
      },
      // add next Mahabharata video here
    ],
  },
  {
    title: "Ramayana Series",
    videos: [
      {
        title: "Arrival of Rama",
        tools: [],
        link: "https://drive.google.com/file/d/1i4jumizJ_VxY9z68JoTlsvzsEIN7syxd/view?usp=sharing",
      },
      {
        title: "Arrival of Hanuman",
        tools: [],
        link: "https://drive.google.com/file/d/1Ua4zrmn6mMZxsAkSp6P0eBW2xldHPUS2/view?usp=sharing",
      },
      {
        title: "World of Ramayana",
        tools: [],
        link: "https://drive.google.com/file/d/1rIBommHUZ0I6lTyigDpk540zlXjg6DaQ/view?usp=sharing",
      },
    ],
  },
  {
    title: "God Series",
    videos: [
      {
        title: "World of Maa Durga",
        tools: [],
        link: "https://drive.google.com/file/d/10qq5SOLkQhpfhlq1UQiseU7Jkrkv9FBg/view?usp=sharing",
      },
      {
        title: "Theeyam",
        tools: [],
        link: "https://drive.google.com/file/d/1htgn42tNtg7RWd7pqTFgYOWURkl5YwvE/view?usp=sharing",
      },
    ],
  },
  {
    title: "Others",
    videos: [
      {
        title: "Formula 1",
        tools: [],
        link: "https://drive.google.com/file/d/188l4K4Mq3unwaVQXoByTqzW2MTXQT2SQ/view?usp=sharing",
      },
      {
        title: "Jailer Blast",
        tools: [],
        link: "https://drive.google.com/file/d/1QlHcju-pVRhYJLfaTOi061yV_QLuMeIh/view?usp=sharing",
      },
      {
        title: "Jailer Title Card",
        tools: [],
        link: "https://drive.google.com/file/d/1n8fZ0tIeEWpcqEHmxgUVaCo7fucmNIU4/view?usp=sharing",
      },
      {
        title: "Love and War Fantasy",
        tools: [],
        link: "https://drive.google.com/file/d/1cy4fqVipdtRmEzXy9f3qgpFzrOfEmBTV/view?usp=sharing",
      },
      {
        title: "Love of Alexa",
        tools: [],
        link: "https://drive.google.com/file/d/19FVZ9sgfGZT3JOM1CHo-VvL7ThC7l2UY/view?usp=sharing",
      },
      {
        title: "One Name",
        tools: [],
        link: "https://drive.google.com/file/d/1mQ9UVfOZ6aVAiyTgdgyqkaVRxbPVwsiA/view?usp=sharing",
      },
      {
        title: "Bangalore Anime",
        tools: [],
        link: "https://drive.google.com/file/d/1J1kEhtOKuP9aMy5IHRT8-D2WGVNaLx4n/view?usp=sharing",
      },
    ],
  },
  // add next series here
];

function VideoCard({ video }) {
  const embed = getEmbed(video);
  const frameRef = useRef(null);
  const [isFull, setIsFull] = useState(false);

  useEffect(() => {
    const onChange = () => {
      const el = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFull(el === frameRef.current);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  const enterFullScreen = () => {
    const el = frameRef.current;
    const request = el?.requestFullscreen || el?.webkitRequestFullscreen;
    if (request) {
      request.call(el);
    } else if (video.link) {
      // iPhones can't make a page element full screen, so open the video itself instead
      window.open(video.link, "_blank", "noopener");
    }
  };

  const exitFullScreen = () => {
    (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
  };

  return (
    <div className="bg-[#0d0906] border border-[#c49260]/20 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(196,146,96,0.3)] hover:border-[#c49260]/40">
      <div ref={frameRef} className="relative w-full aspect-video bg-black">
        {embed?.type === "iframe" && (
          <iframe
            src={embed.url}
            title={video.title || "Video"}
            loading="lazy"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        )}
        {embed?.type === "file" && (
          <video src={embed.url} poster={video.poster} controls playsInline preload="metadata" className="absolute inset-0 w-full h-full" />
        )}
        {isFull && (
          <button
            onClick={exitFullScreen}
            className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/70 text-[#e8c9a0] text-xs font-semibold hover:bg-black/90 transition-colors"
          >
            <XIcon className="w-3.5 h-3.5" />
            Exit full screen
          </button>
        )}
      </div>

      {(video.title || video.tools?.length > 0 || video.link) && (
        <div className="p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-2">
            {video.title && <h3 className="text-lg font-semibold text-[#e8c9a0]">{video.title}</h3>}
            {video.tools?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {video.tools.map((tool) => (
                  <span key={tool} className="text-xs px-3 py-1 rounded-full border border-[#c49260]/30 text-[#c49260]">{tool}</span>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
          <button
            onClick={enterFullScreen}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#c49260] hover:bg-[#d4a373] text-[#0d0906] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <MaximizeIcon className="w-3.5 h-3.5" />
            Full screen
          </button>
          {video.link && (
            <a
              href={video.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#c49260]/70 hover:text-[#e8c9a0] transition-colors whitespace-nowrap"
            >
              <ExternalLinkIcon className="w-3.5 h-3.5" />
              Open in Drive
            </a>
          )}
          </div>
        </div>
      )}
    </div>
  );
}

function SeriesCard({ item, onOpen }) {
  const [failed, setFailed] = useState(false);
  const firstId = getDriveId(item.videos[0]?.link);
  const cover = item.cover || (firstId ? `https://drive.google.com/thumbnail?id=${firstId}&sz=w1000` : null);

  return (
    <button
      onClick={onOpen}
      className="group text-left bg-[#0d0906] border border-[#c49260]/40 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(196,146,96,0.3)] hover:border-[#c49260]/70"
    >
      <div className="relative w-full aspect-video bg-gradient-to-br from-[#2a1c12] to-[#0d0906] overflow-hidden">
        {cover && !failed && (
          <img
            src={cover}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 text-[10px] px-2 py-1 rounded bg-[#c49260] text-[#0d0906] font-bold uppercase tracking-wider">
          <LayersIcon className="w-3 h-3" />
          Series
        </span>
        <span className="absolute bottom-3 right-3 text-xs text-[#e8c9a0]/90">
          {item.videos.length} {item.videos.length === 1 ? "video" : "videos"}
        </span>
      </div>
      <div className="p-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-[#e8c9a0]">{item.title}</h3>
        <span className="px-3 py-1.5 rounded-lg bg-[#c49260] group-hover:bg-[#d4a373] text-[#0d0906] text-xs font-semibold transition-colors whitespace-nowrap">
          Watch Series
        </span>
      </div>
    </button>
  );
}

export default function Work() {
  const [openSeries, setOpenSeries] = useState(null);
  return (
    <section id="work" className="w-full py-20 px-6 flex flex-col items-center gap-4" style={{ fontFamily: "'Inter', sans-serif" }}>
      <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#c49260]/70 font-light">Featured projects</p>
      <h2 className="text-4xl md:text-7xl font-semibold text-[#c49260] tracking-tight text-center">My Work</h2>
      <div className="w-16 h-[2px] bg-[#c49260]/40 mt-2 mb-10"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full max-w-7xl mx-auto">
        {series.map((item) => (
          <SeriesCard key={item.title} item={item} onOpen={() => setOpenSeries(item)} />
        ))}
        {videos.map((video, i) => (
          <VideoCard key={`${i}-${video.link}`} video={video} />
        ))}
      </div>
      <Sheet open={!!openSeries} onOpenChange={(open) => { if (!open) setOpenSeries(null); }}>
        <SheetContent side="right" className="bg-[#0d0906] border-[#c49260]/20 overflow-y-auto p-0 data-[side=right]:sm:max-w-2xl">
          {openSeries && (
            <div className="flex flex-col gap-5 p-4 pt-6 md:p-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              <h2 className="text-xl md:text-2xl font-semibold text-[#e8c9a0] text-center">{openSeries.title}</h2>
              {openSeries.videos.map((video, i) => (
                <VideoCard key={`${i}-${video.link}`} video={video} />
              ))}
            </div>
          )}
        </SheetContent>
      </Sheet>

      {videos.length === 0 && series.length === 0 && (
        <p className="text-sm md:text-base text-[#e8c9a0]/70 text-center">New work coming soon.</p>
      )}
    </section>
  );
}

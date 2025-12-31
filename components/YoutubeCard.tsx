import React from 'react';
import { Youtube, Play } from 'lucide-react';
import { YoutubeVideo } from '../types';

export const YoutubeCard: React.FC<{ uploads: YoutubeVideo[] }> = ({ uploads }) => {
  return (
    <div className="bg-white rounded-[28px] p-6 w-full shadow-sm border border-gray-100 flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
          <Youtube className="w-4 h-4 text-red-500 fill-red-500" />
        </div>
        <span className="text-[14px] font-bold text-[#0f172a]">Recent uploads</span>
      </div>

      <div className="space-y-8">
        {uploads && uploads.length > 0 ? (
          uploads.map((video, idx) => (
            <VideoItem key={idx} video={video} />
          ))
        ) : (
          <p className="text-[13px] text-gray-400 py-4 text-center">No recent uploads found.</p>
        )}
      </div>
    </div>
  );
};

const VideoItem: React.FC<{ video: YoutubeVideo }> = ({ video }) => {
  const thumbUrl = video.thumbnail && video.thumbnail.startsWith('http')
    ? video.thumbnail
    : `https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80`;

  return (
    <div 
      onClick={() => video.url && window.open(video.url, '_blank')}
      className="flex flex-col gap-3 group cursor-pointer active:scale-[0.98] transition-transform"
    >
      <div className="relative aspect-video rounded-[24px] overflow-hidden bg-gray-100 shadow-sm border border-gray-50">
        <img 
          src={thumbUrl} 
          alt={video.title} 
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-black/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-xl">
              <Play className="w-5 h-5 text-black fill-black ml-1" />
           </div>
        </div>
      </div>
      <div className="flex flex-col gap-1 px-1">
        <h3 className="text-[15px] font-bold text-[#0f172a] leading-tight tracking-tight line-clamp-2">
          {video.title}
        </h3>
        <div className="flex items-center gap-2 text-[11px] text-gray-400 font-bold uppercase tracking-wider">
          <span>{video.channel}</span>
          <span className="w-1 h-1 rounded-full bg-gray-200" />
          <span>{video.views} views</span>
          <span className="w-1 h-1 rounded-full bg-gray-200" />
          <span>{video.time}</span>
        </div>
      </div>
    </div>
  );
};
import Link from "next/link";

export default function StoryCard({ dev }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 hover:border-amber-500/60 transition-all duration-300 rounded-2xl p-6 flex flex-col h-full shadow-lg">
      {/* Header: Avatar, Name, Role */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src={dev.image}
          alt={dev.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-amber-500"
        />
        <div>
          <h3 className="text-lg font-bold text-white leading-tight">
            {dev.name}
          </h3>
          <p className="text-sm text-amber-400 font-medium">
            {dev.designation}
          </p>
          <p className="text-xs text-zinc-400">
            {dev.company} • {dev.experience}
          </p>
        </div>
      </div>

      {/* Short About */}
      <p className="text-sm text-zinc-300 mb-3 italic">
        &ldquo;{dev.about}&rdquo;
      </p>

      {/* Story Snippet */}
      <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3 mb-4 flex-grow">
        {dev.story}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {dev.skills.map((skill, index) => (
          <span
            key={index}
            className="text-xs bg-zinc-800 text-amber-300 border border-zinc-700 px-2.5 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Action Button */}
      <Link
        href={`/stories/${dev.id}`}
        className="w-full text-center bg-amber-500 hover:bg-amber-600 text-black font-semibold py-2 rounded-lg transition-colors text-sm"
      >
        Read Full Story
      </Link>
    </div>
  );
}
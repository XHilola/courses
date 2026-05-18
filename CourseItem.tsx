import { Heart } from "lucide-react";

interface CourseItemProps {
    id: number;
    title: string;
    author: string;
    price: number | null;       // null = free
    oldPrice?: number | null;
    rating: number;
    level: "Boshlang'ich" | "Havaskor" | "Professional";
    sections: number;
    category: string;
    lang: "O'z" | "Ру" | "En";
    image: string;              // URL or imported asset
    isActive?: boolean;
}

export default function CourseItem({
    title,
    author,
    price,
    oldPrice,
    rating,
    level,
    sections,
    category,
    lang,
    image,
    isActive = false,
}: CourseItemProps) {
    return (
        <div
            className={`flex gap-4 rounded-2xl p-4 transition-all duration-200 cursor-pointer
                ${isActive
                    ? "bg-[#1a2a3a] border-2 border-[#2b6cb0] shadow-lg shadow-blue-900/30"
                    : "bg-[#1e1e1e] border border-transparent hover:border-[#2b6cb0]/40"
                }`}
        >
            {/* Thumbnail */}
            <div className="relative flex-shrink-0 w-[140px] h-[110px] rounded-xl overflow-hidden bg-[#162032]">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover"
                />
                {/* Rating badge */}
                <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 rounded-md px-2 py-0.5">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-white text-xs font-semibold">{rating.toFixed(1)}</span>
                </div>
                {/* Language badge */}
                <div className="absolute bottom-2 left-2 bg-black/70 rounded-md px-2 py-0.5">
                    <span className="text-white text-[11px] font-medium">{lang}</span>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 min-w-0 gap-1">
                <h3 className={`font-bold text-base leading-snug ${isActive ? "text-[#63b3ed]" : "text-white"}`}>
                    {title}
                </h3>
                <p className="text-gray-400 text-sm">{author}</p>

                {/* Price */}
                <div className="mt-1">
                    {price === null ? (
                        <span className="text-green-400 font-semibold text-sm">Bepul kurs</span>
                    ) : (
                        <div className="flex flex-col gap-0.5">
                            {oldPrice && (
                                <span className="text-red-400 text-xs line-through">
                                    {oldPrice.toLocaleString("uz-UZ")} uzs
                                </span>
                            )}
                            <span className="text-green-400 font-bold text-sm">
                                {price.toLocaleString("uz-UZ")} uzs
                            </span>
                        </div>
                    )}
                </div>

                {/* Meta row */}
                <div className="flex items-center gap-4 mt-auto pt-2 border-t border-white/5 flex-wrap">
                    <MetaItem icon="👤" label={level} />
                    <MetaItem icon="🎓" label={`${sections} ta bo'lim`} />
                    <MetaItem icon="⊞" label={category} />

                    {/* Wishlist */}
                    <button className="ml-auto text-white/30 hover:text-red-400 transition-colors">
                        <Heart size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}

function MetaItem({ icon, label }: { icon: string; label: string }) {
    return (
        <div className="flex items-center gap-1.5 text-gray-400 text-xs">
            <span className="text-sm">{icon}</span>
            <span>{label}</span>
        </div>
    );
}

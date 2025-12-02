type MapViewProps = {
  query: string; // search text
};

function buildMapSrc(query: string) {
  const trimmed = query.trim();

  // Default: Mang Den
  if (!trimmed)
    return "https://www.google.com/maps?q=M%C4%83ng%20%C4%90en%20Kon%20Tum&output=embed";

  return `https://www.google.com/maps?q=${encodeURIComponent(
    trimmed
  )}&output=embed`;
}

export default function MapView({ query }: MapViewProps) {
  const src = buildMapSrc(query);

  return (
    <div className="w-full h-full">
      <iframe
        key={src} 
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full border-0"
        allowFullScreen
      />
    </div>
  );
}

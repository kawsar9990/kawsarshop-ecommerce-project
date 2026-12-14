"use client";

const LAT = 24.105098690537357;
const LON = 90.10544295514084;


const DELTA = 0.04;
const BBOX = `${LON - DELTA},${LAT - DELTA},${LON + DELTA},${LAT + DELTA}`;

const EMBED_SRC = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
  BBOX
)}&layer=mapnik&marker=${LAT}%2C${LON}`;

const EXTERNAL_MAP_URL = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=14/${LAT}/${LON}`;

export default function Maps() {
  return (
    <div className="z-0 w-full rounded-xl p-5 select-none">
      <div className="relative h-[420px] sm:h-[500px] w-full overflow-hidden rounded-[10px] border border-gray-200 bg-gray-100 shadow-sm">
        <iframe
          title="KawsarShop Location Map"
          src={EMBED_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
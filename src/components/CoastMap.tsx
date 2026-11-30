import Link from "next/link";
import { cities } from "@/content/cities";

/**
 * Carte schématique de la côte basque, dessinée en SVG à partir de coordonnées approximatives.
 * Pas de service de cartographie tiers : rien à charger, aucun cookie, et chaque commune est un lien.
 */
const W = 400;
const H = 360;
const LON0 = -1.635;
const LON1 = -1.44;
const LAT0 = 43.41;
const LAT1 = 43.548;

const px = (lon: number, lat: number) => [((lon - LON0) / (LON1 - LON0)) * W, ((LAT1 - lat) / (LAT1 - LAT0)) * H] as const;
const line = (pts: [number, number][]) => pts.map(([lon, lat], i) => `${i ? "L" : "M"}${px(lon, lat).map((n) => n.toFixed(1)).join(" ")}`).join(" ");

const coast: [number, number][] = [
  [-1.513, 43.548],
  [-1.522, 43.53],
  [-1.536, 43.512],
  [-1.548, 43.498],
  [-1.5615, 43.494],
  [-1.557, 43.485],
  [-1.567, 43.478],
  [-1.575, 43.465],
  [-1.585, 43.452],
  [-1.598, 43.44],
  [-1.612, 43.425],
  [-1.625, 43.41],
];
const adour: [number, number][] = [
  [-1.528, 43.527],
  [-1.508, 43.522],
  [-1.493, 43.513],
  [-1.481, 43.5],
  [-1.472, 43.491],
  [-1.455, 43.489],
  [-1.44, 43.492],
];

export function CoastMap({ highlight }: { highlight?: string }) {
  const ocean = `${line(coast)} L0 ${H} L0 0 Z`;
  const [ax, ay] = px(-1.515, 43.485);

  return (
    <figure className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-labelledby="carte-titre">
        <title id="carte-titre">Carte schématique des communes desservies sur la côte basque</title>
        <defs>
          <pattern id="houle" width="16" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 4 Q4 0 8 4 T16 4" fill="none" stroke="#0b0b0b" strokeOpacity=".18" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width={W} height={H} fill="#efede6" />
        <path d={ocean} fill="#ffd400" />
        <path d={ocean} fill="url(#houle)" />
        <path d={line(coast)} fill="none" stroke="#0b0b0b" strokeOpacity=".5" strokeWidth="1.5" />
        <path d={line(adour)} fill="none" stroke="#0b0b0b" strokeWidth="7" strokeLinecap="round" />
        <text x="34" y="190" className="fill-[#0b0b0b]/70 text-[12px] font-semibold italic" style={{ letterSpacing: "0.2em" }}>
          OCÉAN
        </text>
        <text x={px(-1.462, 43.497)[0]} y={px(-1.462, 43.497)[1] - 8} className="fill-[#0b0b0b]/80 text-[10px] font-semibold italic">
          Adour
        </text>

        <circle cx={ax} cy={ay} r="118" fill="#0b0b0b" fillOpacity=".05" stroke="#0b0b0b" strokeOpacity=".35" strokeDasharray="4 5" />

        {cities.map((c) => {
          const [x, y] = px(c.lon, c.lat);
          const on = highlight === c.slug;
          const isBase = c.slug === "plombier-anglet";
          return (
            <Link key={c.slug} href={`/zone-intervention/${c.slug}/`} aria-label={`Plombier à ${c.name}`}>
              <g className="group cursor-pointer">
                {(on || isBase) && <circle cx={x} cy={y} r="16" fill={on ? "#ff4b12" : "#0b0b0b"} fillOpacity=".15" />}
                <circle cx={x} cy={y} r={on ? 7 : 5.5} fill={on ? "#ff4b12" : isBase ? "#0b0b0b" : "#0b0b0b"} stroke="#fff" strokeWidth="3" />
                <text x={x + 11} y={y + 4} className="fill-ink text-[13px] font-bold group-hover:fill-[#ff4b12]" style={{ paintOrder: "stroke", stroke: "#efede6", strokeWidth: 4 }}>
                  {c.name}
                </text>
              </g>
            </Link>
          );
        })}
      </svg>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-mute">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-basque" /> Atelier à Anglet
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full border border-dashed border-basque" /> Intervention en moins de 30 min
        </span>
        <span>Carte schématique</span>
      </figcaption>
    </figure>
  );
}

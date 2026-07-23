import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { levels, records, contestEntries } from "../../db/schema.js";

const initialLevels = [
  {
    rank: 1,
    title: "Open Window",
    creators: "crmsn, Sakura Fubuki Hime",
    wrHolder: "Emethist",
    wrPercentage: "0-0.7%",
    fpsTpsText: "6000 FPS",
    fpsTpsVal: 6000,
    duration: "58s",
    points: "2500.00 pts",
    tags: JSON.stringify(["Alignments, Duals, & Macrobuffs", "2.1", "2 Player"]),
    thumbnailUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    levelIdStr: "92817420",
    version: "2.1",
    isTwoPlayer: true,
    hasRedEye: false,
    description: "Top 1 hardest impossible list level featuring insane microbuffs, extreme alignments, and intricate dual gameplay."
  },
  {
    rank: 2,
    title: "IRONclub",
    creators: "crmsn, ice spirit",
    wrHolder: "ice spirit",
    wrPercentage: "100%",
    fpsTpsText: "2000 FPS",
    fpsTpsVal: 2000,
    duration: "1m 31s",
    points: "2498.20 pts",
    tags: JSON.stringify(["Alignments, Chokepoints, & Frame Perfects", "2.1", "Tentative Placement", "2 Player"]),
    thumbnailUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    levelIdStr: "84920112",
    version: "2.1",
    isTwoPlayer: true,
    hasRedEye: false,
    description: "Brutal 2.1 level requiring extreme frame perfect inputs and tight chokepoint navigation."
  },
  {
    rank: 3,
    title: "Oxygen Shotgun",
    creators: "SureFir3, dvy0107",
    wrHolder: "EmpanadR",
    wrPercentage: "0-0.35%",
    fpsTpsText: "2000 TPS",
    fpsTpsVal: 2000,
    duration: "2m 3s",
    points: "2496.41 pts",
    tags: JSON.stringify(["High CPS & Memory", "2.2", "2 Player", "Former ILL Top 1", "Lowest TPS"]),
    thumbnailUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    levelIdStr: "100928374",
    version: "2.2",
    isTwoPlayer: true,
    hasRedEye: true,
    description: "Legendary Former ILL Top 1 level with high CPS memory patterns and physics triggers."
  },
  {
    rank: 4,
    title: "Ton 618",
    creators: "Giron, Vortrox",
    wrHolder: "Aeternus",
    wrPercentage: "0-0.12%",
    fpsTpsText: "10000 FPS",
    fpsTpsVal: 10000,
    duration: "3m 15s",
    points: "2494.10 pts",
    tags: JSON.stringify(["Frame Perfects", "2.1", "Unrated"]),
    thumbnailUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    levelIdStr: "77392019",
    version: "2.1",
    isTwoPlayer: false,
    hasRedEye: false,
    description: "Infamous supermassive impossible level with astronomical difficulty."
  },
  {
    rank: 5,
    title: "Kouatsu",
    creators: "Krma, Exen",
    wrHolder: "Trick",
    wrPercentage: "0-1.2%",
    fpsTpsText: "3000 FPS",
    fpsTpsVal: 3000,
    duration: "1m 12s",
    points: "2491.80 pts",
    tags: JSON.stringify(["Wave", "2.2", "Duals"]),
    thumbnailUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    levelIdStr: "98201923",
    version: "2.2",
    isTwoPlayer: false,
    hasRedEye: false,
    description: "High-voltage wave alignment level utilizing intense tight corridors."
  },
  {
    rank: 6,
    title: "Minkowski Space",
    creators: "dvy0107, EndLevel",
    wrHolder: "Doggie",
    wrPercentage: "0-0.5%",
    fpsTpsText: "1440 FPS",
    fpsTpsVal: 1440,
    duration: "2m 45s",
    points: "2489.00 pts",
    tags: JSON.stringify(["4D Alignment", "2.2", "Memory"]),
    thumbnailUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=600&q=80",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    levelIdStr: "101928471",
    version: "2.2",
    isTwoPlayer: false,
    hasRedEye: false,
    description: "Complex physics distortion level with spacetime manipulation triggers."
  }
];

export default async (req: Request) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/\.netlify\/functions\/api/, '').replace(/^\/api/, '');

  try {
    // Check if database needs initial seeding
    const existingLevels = await db.select().from(levels);
    if (existingLevels.length === 0) {
      for (const item of initialLevels) {
        await db.insert(levels).values(item);
      }
    }

    if (req.method === "GET" && (path === "" || path === "/" || path === "/levels")) {
      const search = url.searchParams.get("search") || "";
      const sort = url.searchParams.get("sort") || "rank";
      const order = url.searchParams.get("order") || "asc";
      const versionFilter = url.searchParams.get("version");
      const playerFilter = url.searchParams.get("twoPlayer");

      let allLevels = await db.select().from(levels);

      // Search filter
      if (search) {
        const lower = search.toLowerCase();
        allLevels = allLevels.filter(l => 
          l.title.toLowerCase().includes(lower) ||
          l.creators.toLowerCase().includes(lower) ||
          l.levelIdStr.includes(lower) ||
          l.tags.toLowerCase().includes(lower)
        );
      }

      // Version filter
      if (versionFilter && versionFilter !== "all") {
        allLevels = allLevels.filter(l => l.version === versionFilter);
      }

      // 2 Player filter
      if (playerFilter === "true") {
        allLevels = allLevels.filter(l => l.isTwoPlayer);
      }

      // Sorting
      allLevels.sort((a, b) => {
        if (sort === "rank") {
          return order === "desc" ? b.rank - a.rank : a.rank - b.rank;
        }
        if (sort === "fps") {
          return order === "desc" ? (b.fpsTpsVal || 0) - (a.fpsTpsVal || 0) : (a.fpsTpsVal || 0) - (b.fpsTpsVal || 0);
        }
        if (sort === "title") {
          return order === "desc" ? b.title.localeCompare(a.title) : a.title.localeCompare(b.title);
        }
        if (sort === "levelId") {
          return order === "desc" ? b.levelIdStr.localeCompare(a.levelIdStr) : a.levelIdStr.localeCompare(b.levelIdStr);
        }
        if (sort === "random") {
          return Math.random() - 0.5;
        }
        return a.rank - b.rank;
      });

      return Response.json({
        total: allLevels.length,
        levels: allLevels
      });
    }

    if (req.method === "POST" && path === "/records") {
      const body = await req.json();
      const { levelId, player, percentage, videoUrl, fpsTps, notes } = body;
      
      if (!levelId || !player || !percentage || !videoUrl) {
        return Response.json({ error: "Missing required fields" }, { status: 400 });
      }

      const [newRecord] = await db.insert(records).values({
        levelId: Number(levelId),
        player,
        percentage,
        videoUrl,
        fpsTps: fpsTps || "",
        notes: notes || ""
      }).returning();

      return Response.json(newRecord, { status: 201 });
    }

    if (req.method === "POST" && path === "/contest") {
      const body = await req.json();
      const { creatorName, levelName, levelIdStr, videoUrl, notes } = body;

      if (!creatorName || !levelName || !levelIdStr || !videoUrl) {
        return Response.json({ error: "Missing required fields" }, { status: 400 });
      }

      const [entry] = await db.insert(contestEntries).values({
        creatorName,
        levelName,
        levelIdStr,
        videoUrl,
        notes: notes || ""
      }).returning();

      return Response.json(entry, { status: 201 });
    }

    return new Response("Not Found", { status: 404 });
  } catch (err: any) {
    console.error("API error:", err);
    return Response.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/*",
};

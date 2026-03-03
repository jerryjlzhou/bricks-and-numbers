// Unsplash photo URLs for the site
const u = (id: string, w = 800, h?: number) =>
  `https://images.unsplash.com/${id}?w=${w}${h ? `&h=${h}` : ""}&q=80&auto=format&fit=crop`;

export const images = {
  // Hero / Landing
  heroBackground: u("photo-1516156008625-3a9d6067fab5", 2560, 1200),

  // Modern luxury homes
  luxuryHome1: u("photo-1613977257592-4871e5fcd7c4", 800, 600),
  luxuryHome2: u("photo-1706808849780-7a04fbac83ef", 800, 600),
  luxuryHome3: u("photo-1685514823717-7e1ff6ee0563", 800, 600),
  luxuryHome4: u("photo-1643779374741-32c68d087d13", 800, 600),

  // Apartments / Townhouses
  apartment1: u("photo-1678963247798-0944cf6ba34d", 800, 600),
  apartment2: u("photo-1515263487990-61b07816b324", 800, 600),
  apartment3: u("photo-1624204386084-dd8c05e32226", 800, 600),

  // Construction
  construction1: u("photo-1541888946425-d81bb19240f5", 800, 600),
  construction2: u("photo-1599707254554-027aeb4deacd", 800, 600),
  construction3: u("photo-1599995903128-531fc7fb694b", 800, 600),

  // Interiors
  interior1: u("photo-1600210491892-03d54c0aaf87", 800, 600),
  interior2: u("photo-1564078516393-cf04bd966897", 800, 600),
  interior3: u("photo-1628745277862-bc0b2d68c50c", 800, 600),
  interior4: u("photo-1696986681606-b156ccd761c5", 800, 600),

  // Aerial / Suburban
  aerial1: u("photo-1516156008625-3a9d6067fab5", 1200, 600),
  aerial2: u("photo-1565402170291-8491f14678db", 1200, 600),
  suburban1: u("photo-1555192881-efc55b7550f5", 1200, 600),

  // Architecture
  architecture1: u("photo-1574848296471-28f79a036f79", 800, 800),
  architecture2: u("photo-1615406020658-6c4b805f1f30", 800, 600),
  architecture3: u("photo-1614595737683-1740e41bfaac", 800, 600),

  // Business / Office
  office1: u("photo-1600880292203-757bb62b4baf", 800, 500),
  office2: u("photo-1557804506-669a67965ba0", 800, 500),

  // Site map placeholder
  siteMap: u("photo-1565402170291-8491f14678db", 600, 400),
};

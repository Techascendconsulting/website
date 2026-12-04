const asset = (file: string) => `${import.meta.env.BASE_URL}creative/${file}`;

export const creativeAssets = {
  lead: asset('consulting-lead.webp'),
  operations: asset('operations-workshop.webp'),
  analyst: asset('focused-analyst.webp'),
  scrum: asset('scrum-team.webp'),
  reel: asset('tech-ascend-reel.mp4'),
};

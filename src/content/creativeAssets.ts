const asset = (file: string) => `${import.meta.env.BASE_URL}creative/${file}`;

export const creativeAssets = {
  lead: asset('navy-consulting.webp'),
  operations: asset('operations-workshop.webp'),
  analyst: asset('focused-analyst.webp'),
  scrum: asset('scrum-team.webp'),
  reel: asset('navy-reel.mp4'),
};

export type Player = {
  id: string;
  email: string;
  password: string;
};

export const PLAYER_ID = {
  first: "player-1",
  second: "player-2",
} as const;

export function getPlayers(): Player[] {
  return [readPlayer(PLAYER_ID.first, 1), readPlayer(PLAYER_ID.second, 2)];
}

function readPlayer(id: string, number: number): Player {
  return {
    id,
    email: readVariable(`DEMO_PLAYER_${number}_EMAIL`),
    password: readVariable(`DEMO_PLAYER_${number}_PASSWORD`),
  };
}

function readVariable(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);

  return value;
}

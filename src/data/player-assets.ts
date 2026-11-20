import type {Player} from '../types';
import {teamColorAssets} from './team-color-assets';

export const ANONYMOUS_PLAYER_ASSET = 'assets/anonymous-player-fallback.png';

export const playerTeamColorAsset = (player: Player, teamId?: string) => {
  if (!player.lineupStatic || !['blue', 'white', 'red'].includes(teamId ?? '')) return undefined;
  const folder = player.lineupStatic.slice(0, player.lineupStatic.lastIndexOf('/'));
  return teamColorAssets[folder]?.[teamId as 'blue' | 'white' | 'red'];
};

export const playerLineupAsset = (player: Player, teamId?: string) =>
  playerTeamColorAsset(player, teamId) ?? player.lineupStatic ?? player.poster ?? player.image ?? ANONYMOUS_PLAYER_ASSET;

export const playerPosterAsset = (player: Player, teamId?: string) =>
  playerTeamColorAsset(player, teamId) ?? player.poster ?? player.lineupStatic ?? player.image ?? ANONYMOUS_PLAYER_ASSET;

export const playerSummaryAsset = (player: Player, teamId?: string) =>
  playerTeamColorAsset(player, teamId) ?? player.lineupStatic ?? player.image ?? player.poster ?? ANONYMOUS_PLAYER_ASSET;

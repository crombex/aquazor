import { BaitEntity } from '../../bestiary/baits/baits.types';
import { FishEntity } from '../../bestiary/fish/fish.types';
import { FishermanEntity } from '../../bestiary/fishermen/fishermen.types';
import { LocationEntity } from '../../bestiary/locations/locations.types';
import { RodEntity } from '../../bestiary/rods/rods.types';
import { InventoryBaitEntity } from '../../inventory/inventory-baits/inventory-baits.types';
import { InventoryFishEntity } from '../../inventory/inventory-fish/inventory-fish.types';
import { InventoryRodEntity } from '../../inventory/inventory-rods/inventory-rods.types';

export type TActualFish = Pick<
  InventoryFishEntity,
  'fishId' | 'length' | 'sellPrice' | 'weight'
>;

export interface IGameInputData {
  rods: InventoryRodEntity[];
  fisherman: FishermanEntity;
  location: LocationEntity;
  player: { level: number };
  baits: InventoryBaitEntity[];
  startedAt: Date;
}

export interface IGameSlot {
  bestiaryFish: FishEntity | null;
  actualFish: TActualFish | null;
  rod: InventoryRodEntity | null;
  bait: InventoryBaitEntity | null;
  experienceEarned: number;
  baitConsumed: boolean;
  caughtTime: Date | null;
}

interface IRaritySlot {
  index: number;
  weight: number;
}

export interface IRarity {
  common: IRaritySlot;
  uncommon: IRaritySlot;
  rare: IRaritySlot;
  epic: IRaritySlot;
  legendary: IRaritySlot;
}

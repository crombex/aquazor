import { Injectable } from '@nestjs/common';
import {
  EInventoryCategories,
  IGetUserInventoryOptions,
} from './inventory.types';
import { InventoryFishService } from '../inventory-fish/inventory-fish.service';
import { InventoryBaitsService } from '../inventory-baits/inventory-baits.service';
import { InventoryRodsService } from '../inventory-rods/inventory-rods.service';
import { InventoryFishermenService } from '../inventory-fishermen/inventory-fishermen.service';

@Injectable()
export class InventoryService {
  constructor(
    private inventoryFishService: InventoryFishService,
    private inventoryRodsService: InventoryRodsService,
    private inventoryFishermenService: InventoryFishermenService,
    private inventoryBaitsService: InventoryBaitsService,
  ) {}

  async getUserInventory({ category, userId }: IGetUserInventoryOptions) {
    switch (category) {
      case EInventoryCategories.FISH:
        return await this.inventoryFishService.getAllUserFish(userId);
      case EInventoryCategories.BAITS:
        return await this.inventoryBaitsService.getAllUserBaits(userId);
      case EInventoryCategories.FISHERMEN:
        return await this.inventoryFishermenService.getAllUserFishermen(userId);
      case EInventoryCategories.RODS:
        return await this.inventoryRodsService.getAllUserRods(userId);
    }
  }
}

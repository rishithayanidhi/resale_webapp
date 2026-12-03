import type { CarFilters } from "../../features/cars/types";

export async function getCars(_filters?: CarFilters): Promise<never> {
  void _filters;
  throw new Error("Car inventory access is not implemented.");
}

export async function getCarById(_id: string): Promise<never> {
  void _id;
  throw new Error("Car lookup is not implemented.");
}

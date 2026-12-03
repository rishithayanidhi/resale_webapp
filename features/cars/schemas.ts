import type { CarFilters } from "./types";

export type CreateCarInput = {
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
};

export type CarFilterInput = CarFilters;

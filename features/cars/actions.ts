"use server";

import type { CreateCarInput } from "./schemas";

export async function createCarListing(_input: CreateCarInput): Promise<never> {
  void _input;
  throw new Error("Car listing creation is not implemented.");
}

export async function updateCarListing(
  _id: string,
  _input: Partial<CreateCarInput>,
): Promise<never> {
  void _id;
  void _input;
  throw new Error("Car listing updates are not implemented.");
}

export async function deleteCarListing(_id: string): Promise<never> {
  void _id;
  throw new Error("Car listing deletion is not implemented.");
}

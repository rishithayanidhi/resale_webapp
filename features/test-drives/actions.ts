"use server";

import type { CreateTestDriveInput } from "./schemas";

export async function createTestDriveRequest(
  _input: CreateTestDriveInput,
): Promise<never> {
  void _input;
  throw new Error("Test-drive requests are not implemented.");
}

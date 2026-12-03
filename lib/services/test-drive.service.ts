import type { CreateTestDriveInput } from "../../features/test-drives/schemas";

export async function requestTestDrive(
  _input: CreateTestDriveInput,
): Promise<never> {
  void _input;
  throw new Error("Test-drive storage is not implemented.");
}

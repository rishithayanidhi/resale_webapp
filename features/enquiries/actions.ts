"use server";

import type { CreateEnquiryInput } from "./schemas";

export async function createEnquiry(
  _input: CreateEnquiryInput,
): Promise<never> {
  void _input;
  throw new Error("Enquiry submission is not implemented.");
}

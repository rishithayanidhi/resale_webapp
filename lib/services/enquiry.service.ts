import type { CreateEnquiryInput } from "../../features/enquiries/schemas";

export async function submitEnquiry(
  _input: CreateEnquiryInput,
): Promise<never> {
  void _input;
  throw new Error("Enquiry storage is not implemented.");
}

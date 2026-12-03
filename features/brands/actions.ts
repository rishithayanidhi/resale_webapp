"use server";

export async function getBrandBySlug(_slug: string): Promise<never> {
  void _slug;
  throw new Error("Brand lookup is not implemented.");
}

export type CarListing = {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  imageUrls: string[];
};

export type CarFilters = {
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  year?: number;
};

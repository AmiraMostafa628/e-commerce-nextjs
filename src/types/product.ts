export interface productDetails {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: ratingType;
}

interface ratingType {
  rate: number;
  count: number;
}

import { FoodDetails } from "@/features/food/food-details";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <FoodDetails id={id} />;
}

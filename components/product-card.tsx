import Stripe from "stripe";
import Link from "next/link";
import { Card, CardTitle, CardHeader, CardContent } from "./ui/card";
import Image from "next/image";
import { Button } from "./ui/button";

interface Props {
  product: Stripe.Product;
}

export const ProductCard = ({ product }: Props) => {
  const price = product.default_price as Stripe.Price;

  return (
    <Link href={`/products/${product.id}`} className="block h-full">
      <Card className="group hover:shadow-2xl transition duration-300 py-0 h-full border-2 border-gray-300">
        {product.images && product.images[0] && (
          <div className="relative h-60 w-full">
            <Image
              alt={product.name}
              src={product.images[0]}
              layout="fill"
              objectFit="cover"
              className="group-hover:opacity-90 transition-opacity duration-300 ease-in-out rounded-t-lg"
            />
          </div>
        )}

        <CardHeader className="px-4">
          <CardTitle className="font-bold">{product.name}</CardTitle>
        </CardHeader>
        <CardContent className="px-4 flex flex-col flex-1 pb-4">
          {product.description && <p className="text-gray-600 text-sm mb-2 line-clamp-1">{product.description}</p>}
          {price && price.unit_amount && (
            <p className="font-bold mb-2">
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          )}

          <Button className="mt-auto">View details</Button>
        </CardContent>
      </Card>
    </Link>
  );
};

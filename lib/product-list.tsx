import Stripe from "stripe";
import { ProductCard } from "@/components/product-card";

interface Props {
  products: Stripe.Product[];
}

export const ProductList = ({ products }: Props) => {
  return (
    <div>
      <div className="mb-6 flex justify-center">
        <input 
        type="text" 
        placeholder="Search products..." 
        className="w-full max-w-md outline-none text-md border border-gray-300 rounded w-sm px-4 py-2"/>
      </div>

      <ul className=" mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, key) => {
          return (
            <li key={key}>
              <ProductCard product={product} />
            </li>
          );
        })}
      </ul>
    </div>
  );
};

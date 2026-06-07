"use client";

import { useAppSelector } from "@/store/hook";
import { ShoppingCart, ShoppingCartIcon } from "lucide-react";

export default function CartComponent() {
const { totalQuantity, totalAmount } = useAppSelector((state) => state.cart);
  return (
    <div className="p-6">
      <div className="relative inline-flex ">
        <ShoppingCartIcon size={24} />
        <span className=" font-bold bg-black  text-white absolute  -right-1 text-xs w-3 h-3 rounded-full flex items-center justify-center">
          {totalQuantity}
        </span>
      </div>
      {totalAmount}
    </div>
  );
}

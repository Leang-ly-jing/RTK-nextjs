'use client'

import { useAppDispatch, useAppSelector } from "@/store/hook"
import { Button } from "./ui/button"
import { addToCart, CartItem, removeFromCart } from "@/features/addToCart";
import { ProductComponent } from "./ProductComponent";
import { ProductType } from "@/type/product";

export default function AddToCartButtonComponent({product}:{product: CartItem}){
    const dispatch = useAppDispatch();
    
    return(
        <div>
            <Button onClick={()=>dispatch(addToCart(product))}>add To Cart</Button>
            <Button onClick={()=>dispatch(removeFromCart(1))}>Remove</Button>
        </div>
    )
}
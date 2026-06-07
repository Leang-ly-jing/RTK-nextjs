import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import AddToCartButtonComponent from "./AddToCartButtonComponent"
import { CartItem } from "@/features/addToCart";
const product :CartItem = { id: 1, name: "Shoes", image: "Loopy so cute loopy pink loopy loopy Cuteee Buy loopy", price: 99, quantity: 1 };
export function ProductComponent() {
  return (
    <Card size="sm" className="mx-auto w-full max-w-sm">
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        <CardDescription>
          ${product.price}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          {product.image}
        </p>
      </CardContent>
      <CardFooter>
        
        <AddToCartButtonComponent product={product}/>
      </CardFooter>
    </Card>
  )
}

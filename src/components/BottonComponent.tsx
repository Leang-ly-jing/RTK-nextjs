'use client'
import { Button } from "./ui/button";
import { decrement, increment, resetValue } from "@/features/countSlice";
import { useAppDispatch } from "@/store/hook";

export default function ButtonComponent(){
    const dispatch = useAppDispatch();
    return(
        <div>
            <Button onClick={()=>(dispatch(increment()))}>Increment</Button>
            <Button onClick={()=>dispatch(decrement())}>Decrement</Button>
            <Button onClick={()=>dispatch(resetValue())}>ResetValue</Button>
        </div>
    )
}
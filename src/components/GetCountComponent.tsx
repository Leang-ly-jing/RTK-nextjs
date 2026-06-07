'use client'

import { useAppSelector } from "@/store/hook"

export default function GetCountPage(){
  const count = useAppSelector((value)=> value.count.value)
  return (
    <div>
      Count : {count}
    </div>
  )
}
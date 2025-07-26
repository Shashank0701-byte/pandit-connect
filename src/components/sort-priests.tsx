"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCallback } from "react";

export function SortPriests() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set(name, value)
      return params.toString()
    },
    [searchParams]
  )

  const handleSortChange = (value: string) => {
      router.push(pathname + '?' + createQueryString('sort', value))
  }

  return (
    <Select onValueChange={handleSortChange} defaultValue={searchParams.get('sort') || 'rating-desc'}>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="rating-desc">Rating: High to Low</SelectItem>
        <SelectItem value="rating-asc">Rating: Low to High</SelectItem>
      </SelectContent>
    </Select>
  )
}

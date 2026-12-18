'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useSite } from '../theme-provider'

export function AllProducts() {
  const { locale } = useSite()
  return (
    <Link href="/products" className="inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-70">
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>{locale.startsWith('zh') ? '全部产品' : 'All products'}</span>
    </Link>
  )
}

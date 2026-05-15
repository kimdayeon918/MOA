"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { products } from "@/lib/products-data"
import { Search, Clock, Users, SlidersHorizontal, X } from "lucide-react"
import { useEffect } from "react"

const categories = ["전체", "농기계/장비", "비료/퇴비", "종자/모종", "농약/방제", "포장/유통", "시설자재"]

function ProductCard({ product }: { product: typeof products[0] }) {
  const [participants, setParticipants] = useState(product.currentParticipants)
  const progress = Math.min((participants / product.targetParticipants) * 100, 100)
  const discountPercent = Math.round(
    ((product.originalPrice - product.discountPrice) / product.originalPrice) * 100
  )

  const [timeLeft, setTimeLeft] = useState("")

  useEffect(() => {
    const calculateTimeLeft = () => {
      const end = new Date(product.endDate).getTime()
      const now = new Date().getTime()
      const diff = end - now

      if (diff <= 0) {
        setTimeLeft("마감")
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

      if (days > 0) {
        setTimeLeft(`${days}일 ${hours}시간`)
      } else {
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        setTimeLeft(`${hours}시간 ${minutes}분`)
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 60000)
    return () => clearInterval(timer)
  }, [product.endDate])

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8 && participants < product.targetParticipants) {
        setParticipants((prev) => Math.min(prev + 1, product.targetParticipants))
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [participants, product.targetParticipants])

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border hover:border-primary/30 h-full">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="px-2 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-md">
              {discountPercent}% 할인
            </span>
            <span className="px-2 py-1 text-xs font-medium bg-card/90 backdrop-blur text-foreground rounded-md">
              {product.category}
            </span>
          </div>
          {progress >= 100 && (
            <div className="absolute inset-0 bg-primary/90 flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">목표 달성!</span>
            </div>
          )}
        </div>

        <CardContent className="p-4">
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-primary">
              {product.discountPrice.toLocaleString()}원
            </span>
            <span className="text-sm text-muted-foreground line-through">
              {product.originalPrice.toLocaleString()}원
            </span>
          </div>

          <div className="space-y-3">
            <div className="relative h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>
                  <span className="font-medium text-foreground">{participants}</span>/
                  {product.targetParticipants}명
                </span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{timeLeft}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("전체")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"latest" | "discount" | "popular">("latest")
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = useMemo(() => {
    let filtered = products

    if (selectedCategory !== "전체") {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
    }

    switch (sortBy) {
      case "discount":
        filtered = [...filtered].sort((a, b) => {
          const discountA = (a.originalPrice - a.discountPrice) / a.originalPrice
          const discountB = (b.originalPrice - b.discountPrice) / b.originalPrice
          return discountB - discountA
        })
        break
      case "popular":
        filtered = [...filtered].sort(
          (a, b) => b.currentParticipants - a.currentParticipants
        )
        break
      default:
        break
    }

    return filtered
  }, [selectedCategory, searchQuery, sortBy])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-primary/5 to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              진행중인 공구
            </h1>
            <p className="text-muted-foreground mb-8">
              함께 구매하고 더 저렴하게! 원하는 상품을 찾아보세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="상품명으로 검색"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>
              <Button
                variant="outline"
                className="gap-2 sm:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                필터
              </Button>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              <aside
                className={`lg:w-64 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}
              >
                <div>
                  <h3 className="font-semibold text-foreground mb-3">카테고리</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted text-foreground"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-foreground mb-3">정렬</h3>
                  <div className="space-y-2">
                    {[
                      { value: "latest", label: "최신순" },
                      { value: "discount", label: "할인율순" },
                      { value: "popular", label: "인기순" },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setSortBy(option.value as typeof sortBy)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          sortBy === option.value
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted text-foreground"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </aside>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-muted-foreground">
                    총 <span className="font-medium text-foreground">{filteredProducts.length}</span>개의 상품
                  </p>
                  <div className="hidden sm:flex gap-2">
                    {[
                      { value: "latest", label: "최신순" },
                      { value: "discount", label: "할인율순" },
                      { value: "popular", label: "인기순" },
                    ].map((option) => (
                      <Button
                        key={option.value}
                        variant={sortBy === option.value ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setSortBy(option.value as typeof sortBy)}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <p className="text-muted-foreground text-lg">
                      검색 결과가 없습니다.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => {
                        setSearchQuery("")
                        setSelectedCategory("전체")
                      }}
                    >
                      필터 초기화
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

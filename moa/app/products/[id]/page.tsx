"use client"

import { use, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { products, getProductById } from "@/lib/products-data"
import {
  Clock,
  Users,
  Star,
  Truck,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Heart,
  Share2,
} from "lucide-react"

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const product = getProductById(id)

  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [participants, setParticipants] = useState(product?.currentParticipants || 0)
  const [timeLeft, setTimeLeft] = useState("")
  const [isWishlisted, setIsWishlisted] = useState(false)

  useEffect(() => {
    if (!product) return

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
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

      if (days > 0) {
        setTimeLeft(`${days}일 ${hours}시간 ${minutes}분`)
      } else {
        setTimeLeft(`${hours}시간 ${minutes}분`)
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 60000)
    return () => clearInterval(timer)
  }, [product])

  useEffect(() => {
    if (!product) return

    const interval = setInterval(() => {
      if (Math.random() > 0.7 && participants < product.targetParticipants) {
        setParticipants((prev) => Math.min(prev + 1, product.targetParticipants))
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [participants, product])

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              상품을 찾을 수 없습니다
            </h1>
            <Button asChild>
              <Link href="/products">목록으로 돌아가기</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const progress = Math.min((participants / product.targetParticipants) * 100, 100)
  const discountPercent = Math.round(
    ((product.originalPrice - product.discountPrice) / product.originalPrice) * 100
  )
  const totalPrice = product.discountPrice * quantity

  const handlePurchase = () => {
    router.push(`/checkout?productId=${product.id}&quantity=${quantity}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            뒤로가기
          </button>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-4">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                <img
                  src={product.images[selectedImageIndex]}
                  alt={product.title}
                  className="object-cover w-full h-full"
                />
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setSelectedImageIndex((prev) =>
                          prev === 0 ? product.images.length - 1 : prev - 1
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center hover:bg-card transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() =>
                        setSelectedImageIndex((prev) =>
                          prev === product.images.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center hover:bg-card transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-lg">
                    {discountPercent}% 할인
                  </span>
                </div>
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === index
                          ? "border-primary"
                          : "border-transparent hover:border-border"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.title} ${index + 1}`}
                        className="object-cover w-full h-full"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 text-xs font-medium bg-muted text-muted-foreground rounded">
                    {product.category}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {product.title}
                </h1>
                <p className="text-muted-foreground">{product.description}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">판매자:</span>
                <span className="font-medium text-foreground">
                  {product.seller.name}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{product.seller.rating}</span>
                  <span className="text-sm text-muted-foreground">
                    ({product.seller.reviewCount})
                  </span>
                </div>
              </div>

              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-primary">
                      <Clock className="h-5 w-5" />
                      <span className="font-medium">남은 시간</span>
                    </div>
                    <span className="text-lg font-bold text-primary">{timeLeft}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">참여 현황</span>
                      <span className="font-medium text-foreground">
                        {participants}/{product.targetParticipants}명
                      </span>
                    </div>
                    <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {product.targetParticipants - participants}명 더 모이면 공구가
                      성사됩니다!
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-primary">
                    {product.discountPrice.toLocaleString()}원
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    {product.originalPrice.toLocaleString()}원
                  </span>
                </div>
                <p className="text-sm text-green-600 font-medium">
                  {(product.originalPrice - product.discountPrice).toLocaleString()}원
                  절약!
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-foreground">수량</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="h-10 w-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-12 text-center font-medium text-lg">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="h-10 w-10 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-4 border-t border-border">
                  <span className="font-medium text-foreground">총 금액</span>
                  <span className="text-2xl font-bold text-primary">
                    {totalPrice.toLocaleString()}원
                  </span>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                  >
                    <Heart
                      className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`}
                    />
                  </Button>
                  <Button variant="outline" size="lg" className="gap-2">
                    <Share2 className="h-5 w-5" />
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1"
                    disabled={progress >= 100}
                    onClick={handlePurchase}
                  >
                    {progress >= 100 ? "마감됨" : "참여하기"}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Truck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">배송 정보</p>
                    <p className="text-xs text-muted-foreground">
                      {product.deliveryInfo}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">안전 결제</p>
                    <p className="text-xs text-muted-foreground">
                      공구 미성사시 전액 환불
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">상품 정보</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {product.specs.map((spec, index) => (
                      <div
                        key={index}
                        className="flex justify-between py-2 border-b border-border last:border-0"
                      >
                        <span className="text-muted-foreground">{spec.label}</span>
                        <span className="font-medium text-foreground">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h2 className="text-xl font-bold text-foreground mb-4">
                다른 공구도 둘러보세요
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {products
                  .filter((p) => p.id !== product.id)
                  .slice(0, 4)
                  .map((p) => (
                    <Link key={p.id} href={`/products/${p.id}`}>
                      <Card className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="aspect-square bg-muted">
                          <img
                            src={p.imageUrl}
                            alt={p.title}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <CardContent className="p-3">
                          <h3 className="text-sm font-medium text-foreground line-clamp-1 mb-1">
                            {p.title}
                          </h3>
                          <p className="text-sm font-bold text-primary">
                            {p.discountPrice.toLocaleString()}원
                          </p>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

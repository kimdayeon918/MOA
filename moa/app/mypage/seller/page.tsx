"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Package,
  Users,
  TrendingUp,
  Plus,
  Search,
  Trash2,
  Eye,
  AlertTriangle,
  Settings,
  LogOut,
  ChevronDown,
  Wallet,
  Bell,
  Store,
  Edit,
} from "lucide-react"
import { Header } from "@/components/header"

// 판매자 정보
const sellerInfo = {
  name: "김영농",
  storeName: "푸른농장 직거래",
  email: "farmer@example.com",
  phone: "010-1234-5678",
  profileImage: "",
  joinDate: "2024년 3월",
  verifiedSeller: true,
}

// Mock data for seller's products
const mockSellerProducts = [
  {
    id: "1",
    title: "고효율 복합비료 20kg - 질소/인산/칼륨 균형",
    originalPrice: 45000,
    discountPrice: 28000,
    currentParticipants: 78,
    targetParticipants: 100,
    imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&auto=format&fit=crop&q=60",
    category: "비료/퇴비",
    status: "진행중",
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    totalSales: 2184000,
  },
  {
    id: "2",
    title: "프리미엄 토마토 종자 1000립 - 고당도 품종",
    originalPrice: 85000,
    discountPrice: 52000,
    currentParticipants: 50,
    targetParticipants: 50,
    imageUrl: "https://images.unsplash.com/photo-1592921870789-04563d55041c?w=800&auto=format&fit=crop&q=60",
    category: "종자/모종",
    status: "마감",
    endDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    totalSales: 2600000,
  },
  {
    id: "3",
    title: "충전식 전동 분무기 20L - 농약살포용",
    originalPrice: 180000,
    discountPrice: 125000,
    currentParticipants: 32,
    targetParticipants: 40,
    imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop&q=60",
    category: "농기계/장비",
    status: "진행중",
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    totalSales: 4000000,
  },
]

export default function SellerMyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<string | null>(null)
  const [products, setProducts] = useState(mockSellerProducts)

  const totalSales = products.reduce((sum, p) => sum + p.totalSales, 0)
  const totalParticipants = products.reduce((sum, p) => sum + p.currentParticipants, 0)
  const activeProducts = products.filter(p => p.status === "진행중").length
  const pendingSettlement = totalSales * 0.15 // 예시: 정산 대기금

  const handleDeleteProduct = (productId: string) => {
    setProductToDelete(productId)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (productToDelete) {
      setProducts(products.filter(p => p.id !== productToDelete))
      setDeleteDialogOpen(false)
      setProductToDelete(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "진행중":
        return "bg-primary/10 text-primary border-primary/20"
      case "마감":
        return "bg-muted text-muted-foreground border-muted"
      default:
        return "bg-muted text-muted-foreground border-muted"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Custom Header for Logged-in Seller */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary">모아</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              공구 둘러보기
            </Link>
            <Link href="#categories" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              카테고리
            </Link>
            <Link href="/mypage/seller" className="text-sm font-medium text-foreground transition-colors">
              마이페이지
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] text-white flex items-center justify-center">
                3
              </span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 pl-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={sellerInfo.profileImage} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      {sellerInfo.name.slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{sellerInfo.name}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium">{sellerInfo.name}</p>
                  <p className="text-xs text-muted-foreground">{sellerInfo.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/mypage/seller" className="cursor-pointer">
                    <Store className="mr-2 h-4 w-4" />
                    마이페이지
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/mypage/seller/settings" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    설정
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  로그아웃
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu Button */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                    {sellerInfo.name.slice(0, 1)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">{sellerInfo.name}</p>
                <p className="text-xs text-muted-foreground">{sellerInfo.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/products" className="cursor-pointer">
                  공구 둘러보기
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/mypage/seller" className="cursor-pointer">
                  <Store className="mr-2 h-4 w-4" />
                  마이페이지
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/mypage/seller/settings" className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  설정
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                로그아웃
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Profile Section */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={sellerInfo.profileImage} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                      {sellerInfo.name.slice(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-xl font-bold text-foreground">{sellerInfo.name}</h1>
                      {sellerInfo.verifiedSeller && (
                        <Badge className="bg-primary/10 text-primary border-primary/20">인증 판매자</Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground">{sellerInfo.storeName}</p>
                    <p className="text-sm text-muted-foreground mt-1">{sellerInfo.joinDate} 가입</p>
                  </div>
                </div>
                <div className="sm:ml-auto flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Edit className="h-4 w-4" />
                    프로필 수정
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Settings className="h-4 w-4" />
                    설정
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">총 매출</p>
                  <p className="text-lg sm:text-2xl font-bold text-foreground">
                    {(totalSales / 10000).toFixed(0)}만원
                  </p>
                </div>
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">정산 대기</p>
                  <p className="text-lg sm:text-2xl font-bold text-foreground">
                    {(pendingSettlement / 10000).toFixed(0)}만원
                  </p>
                </div>
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-chart-4/10 flex items-center justify-center">
                  <Wallet className="h-5 w-5 sm:h-6 sm:w-6 text-chart-4" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">총 참여자</p>
                  <p className="text-lg sm:text-2xl font-bold text-foreground">
                    {totalParticipants}명
                  </p>
                </div>
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Users className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-1">진행중 공구</p>
                  <p className="text-lg sm:text-2xl font-bold text-foreground">
                    {activeProducts}개
                  </p>
                </div>
                <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <Package className="h-5 w-5 sm:h-6 sm:w-6 text-chart-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Products Section */}
        <div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground">내 상품 목록</h2>
              <p className="text-sm text-muted-foreground">상품을 클릭하여 참여자 목록을 확인하세요</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="상품명 검색..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button className="gap-2 w-full sm:w-auto">
                <Plus className="h-4 w-4" />
                새 상품 등록
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            {products
              .filter(p => p.title.includes(searchQuery))
              .map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row">
                      <div className="w-full sm:w-40 h-40 sm:h-auto flex-shrink-0">
                        <img
                          src={product.imageUrl}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-4">
                        <div className="flex flex-col sm:flex-row justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className={getStatusColor(product.status)}>
                                {product.status}
                              </Badge>
                              <Badge variant="outline">{product.category}</Badge>
                            </div>
                            <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                              {product.title}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <span>
                                참여: <strong className="text-foreground">{product.currentParticipants}/{product.targetParticipants}</strong>명
                              </span>
                              <span>
                                판매가: <strong className="text-foreground">{product.discountPrice.toLocaleString()}원</strong>
                              </span>
                              <span>
                                매출: <strong className="text-primary">{product.totalSales.toLocaleString()}원</strong>
                              </span>
                            </div>
                          </div>
                          <div className="flex sm:flex-col gap-2">
                            <Button variant="outline" size="sm" className="gap-1 flex-1 sm:flex-none" asChild>
                              <Link href={`/mypage/seller/products/${product.id}`}>
                                <Users className="h-4 w-4" />
                                <span>참여자</span>
                              </Link>
                            </Button>
                            <Button variant="outline" size="sm" className="gap-1 flex-1 sm:flex-none" asChild>
                              <Link href={`/products/${product.id}`}>
                                <Eye className="h-4 w-4" />
                                <span className="hidden sm:inline">보기</span>
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-1 flex-1 sm:flex-none text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="hidden sm:inline">삭제</span>
                            </Button>
                          </div>
                        </div>
                        {/* Progress Bar */}
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>목표 달성률</span>
                            <span>{Math.round((product.currentParticipants / product.targetParticipants) * 100)}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary transition-all duration-500"
                              style={{
                                width: `${Math.min((product.currentParticipants / product.targetParticipants) * 100, 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {products.filter(p => p.title.includes(searchQuery)).length === 0 && (
            <div className="text-center py-12">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">등록된 상품이 없습니다</p>
              <Button className="mt-4 gap-2">
                <Plus className="h-4 w-4" />
                첫 상품 등록하기
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              상품 삭제
            </DialogTitle>
            <DialogDescription>
              이 상품을 삭제하시겠습니까? 삭제된 상품은 복구할 수 없으며, 진행 중인 공구가 있다면 모든 참여자에게 환불 처리됩니다.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              취소
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              삭제
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

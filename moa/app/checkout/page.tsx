"use client"

import { useState, Suspense } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { getProductById } from "@/lib/products-data"
import {
  ChevronLeft,
  Check,
  Minus,
  Plus,
  Search,
  Users,
} from "lucide-react"

// 로그인된 회원 정보 (실제로는 API에서 가져옴)
const loggedInUser = {
  name: "김농부",
  email: "farmer@moa.kr",
  phone: "010-1234-5678",
}

function CheckoutContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const productId = searchParams.get("productId")
  const initialQuantity = parseInt(searchParams.get("quantity") || "1")

  const product = productId ? getProductById(productId) : null

  const [quantity, setQuantity] = useState(initialQuantity)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  // 주문자 정보 (회원 정보에서 불러옴)
  const [ordererInfo] = useState({
    name: loggedInUser.name,
    email: loggedInUser.email,
    phone: loggedInUser.phone,
  })

  // 배송지 정보
  const [shippingInfo, setShippingInfo] = useState({
    receiverName: "",
    receiverPhone: "",
    zipCode: "",
    address: "",
    addressDetail: "",
    isSameAsOrderer: false,
  })

  // 약관 동의
  const [agreements, setAgreements] = useState({
    paymentTerms: false,
    privacyTerms: false,
    allAgree: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              상품 정보를 찾을 수 없습니다
            </h1>
            <Button asChild>
              <Link href="/products">상품 목록으로</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // 수량 조절
  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(99, prev + delta)))
  }

  // 배송지 정보 변경
  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setShippingInfo((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  // 주문자 정보와 동일
  const handleSameAsOrderer = (checked: boolean) => {
    setShippingInfo((prev) => ({
      ...prev,
      isSameAsOrderer: checked,
      receiverName: checked ? ordererInfo.name : "",
      receiverPhone: checked ? ordererInfo.phone : "",
    }))
  }

  // 전체 동의
  const handleAllAgree = (checked: boolean) => {
    setAgreements({
      paymentTerms: checked,
      privacyTerms: checked,
      allAgree: checked,
    })
  }

  // 개별 동의
  const handleAgreementChange = (key: "paymentTerms" | "privacyTerms", checked: boolean) => {
    const newAgreements = { ...agreements, [key]: checked }
    newAgreements.allAgree = newAgreements.paymentTerms && newAgreements.privacyTerms
    setAgreements(newAgreements)
  }

  // 주소 검색 (실제로는 다음 주소 API 연동)
  const handleAddressSearch = () => {
    // 데모용 주소 설정
    setShippingInfo((prev) => ({
      ...prev,
      zipCode: "12345",
      address: "경기도 화성시 농업로 123",
    }))
  }

  // 폼 유효성 검사
  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!shippingInfo.receiverName.trim()) newErrors.receiverName = "받는 분 이름을 입력해주세요"
    if (!shippingInfo.receiverPhone.trim()) newErrors.receiverPhone = "연락처를 입력해주세요"
    if (!shippingInfo.zipCode.trim()) newErrors.zipCode = "우편번호를 입력해주세요"
    if (!shippingInfo.address.trim()) newErrors.address = "주소를 입력해주세요"
    if (!agreements.paymentTerms) newErrors.paymentTerms = "결제 대행 서비스 이용약관에 동의해주세요"
    if (!agreements.privacyTerms) newErrors.privacyTerms = "개인정보 제3자 제공에 동의해주세요"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // 결제하기
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setIsComplete(true)
  }

  // 금액 계산
  const unitPrice = product.discountPrice
  const totalPrice = unitPrice * quantity
  const deliveryFee = totalPrice >= 50000 ? 0 : 3000
  const finalPrice = totalPrice + deliveryFee
  const discountRate = Math.round((1 - product.discountPrice / product.originalPrice) * 100)

  // 결제 완료 화면
  if (isComplete) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12">
          <div className="max-w-md w-full mx-auto px-4 text-center">
            <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              공구 참여 완료!
            </h1>
            <p className="text-muted-foreground mb-8">
              공구가 성사되면 결제가 진행됩니다.
              <br />
              진행 상황은 마이페이지에서 확인하실 수 있습니다.
            </p>

            <Card className="mb-6 text-left">
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">주문 상품</span>
                  <span className="font-medium text-foreground">{product.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">수량</span>
                  <span className="font-medium text-foreground">{quantity}개</span>
                </div>
                <div className="flex justify-between border-t pt-3">
                  <span className="text-muted-foreground">결제 예정 금액</span>
                  <span className="font-bold text-primary">
                    {finalPrice.toLocaleString()}원
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" asChild>
                <Link href="/products">계속 둘러보기</Link>
              </Button>
              <Button className="flex-1" asChild>
                <Link href="/">홈으로</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* 뒤로가기 */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            뒤로가기
          </button>

          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
            공구 참여하기
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. 주문 상품 정보 */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">주문 상품</h2>
                <div className="flex gap-4">
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded mb-2">
                      {product.category}
                    </span>
                    <h3 className="font-medium text-foreground line-clamp-2">
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-lg font-bold text-primary">
                        {product.discountPrice.toLocaleString()}원
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice.toLocaleString()}원
                      </span>
                      <span className="text-sm font-medium text-destructive">
                        {discountRate}% 할인
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>현재 {product.currentParticipants}명 참여중</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 2. 주문자 정보 */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">주문자 정보</h2>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">이름</span>
                    <span className="font-medium text-foreground">{ordererInfo.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">이메일</span>
                    <span className="font-medium text-foreground">{ordererInfo.email}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">연락처</span>
                    <span className="font-medium text-foreground">{ordererInfo.phone}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 3. 배송지 정보 */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-foreground">배송지 정보</h2>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={shippingInfo.isSameAsOrderer}
                      onCheckedChange={(checked) => handleSameAsOrderer(checked as boolean)}
                    />
                    <span className="text-sm text-muted-foreground">주문자 정보와 동일</span>
                  </label>
                </div>

                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="receiverName">
                        받는 분 <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="receiverName"
                        name="receiverName"
                        value={shippingInfo.receiverName}
                        onChange={handleShippingChange}
                        placeholder="받는 분 이름"
                      />
                      {errors.receiverName && (
                        <p className="text-sm text-destructive">{errors.receiverName}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="receiverPhone">
                        연락처 <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="receiverPhone"
                        name="receiverPhone"
                        value={shippingInfo.receiverPhone}
                        onChange={handleShippingChange}
                        placeholder="010-0000-0000"
                      />
                      {errors.receiverPhone && (
                        <p className="text-sm text-destructive">{errors.receiverPhone}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="zipCode">
                      주소 <span className="text-destructive">*</span>
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="zipCode"
                        name="zipCode"
                        value={shippingInfo.zipCode}
                        onChange={handleShippingChange}
                        placeholder="우편번호"
                        className="w-32"
                        readOnly
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleAddressSearch}
                        className="gap-2"
                      >
                        <Search className="h-4 w-4" />
                        주소 검색
                      </Button>
                    </div>
                    {errors.zipCode && (
                      <p className="text-sm text-destructive">{errors.zipCode}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Input
                      id="address"
                      name="address"
                      value={shippingInfo.address}
                      onChange={handleShippingChange}
                      placeholder="도로명 주소"
                      readOnly
                    />
                    {errors.address && (
                      <p className="text-sm text-destructive">{errors.address}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Input
                      id="addressDetail"
                      name="addressDetail"
                      value={shippingInfo.addressDetail}
                      onChange={handleShippingChange}
                      placeholder="상세 주소 (동/호수 등)"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 4. 수량 선택 */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">수량 선택</h2>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        className="p-3 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-12 text-center font-medium text-foreground">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= 99}
                        className="p-3 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="text-muted-foreground">
                      {unitPrice.toLocaleString()}원 x {quantity}개
                    </span>
                  </div>
                  <span className="text-xl font-bold text-foreground">
                    {totalPrice.toLocaleString()}원
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* 5. 최종 결제 금액 */}
            <Card className="border-primary">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">최종 결제 금액</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">상품 금액</span>
                    <span className="text-foreground">{totalPrice.toLocaleString()}원</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">배송비</span>
                    <span className="text-foreground">
                      {deliveryFee === 0 ? "무료" : `${deliveryFee.toLocaleString()}원`}
                    </span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-xs text-muted-foreground">
                      * 50,000원 이상 구매 시 무료배송
                    </p>
                  )}
                  <div className="border-t border-border pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">총 결제 금액</span>
                      <span className="text-2xl font-bold text-primary">
                        {finalPrice.toLocaleString()}원
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-primary/5 rounded-lg mt-4">
                    <p className="text-sm text-primary">
                      현재 {product.currentParticipants}명이 참여중이며, 공구 달성률 기준 {discountRate}% 할인가가 적용되었습니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 6. 약관 동의 */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">약관 동의</h2>
                <div className="space-y-4">
                  {/* 전체 동의 */}
                  <label className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg cursor-pointer">
                    <Checkbox
                      checked={agreements.allAgree}
                      onCheckedChange={(checked) => handleAllAgree(checked as boolean)}
                    />
                    <span className="font-medium text-foreground">전체 동의</span>
                  </label>

                  <div className="space-y-3 pl-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox
                        checked={agreements.paymentTerms}
                        onCheckedChange={(checked) => handleAgreementChange("paymentTerms", checked as boolean)}
                        className="mt-0.5"
                      />
                      <div>
                        <span className="text-sm text-foreground">
                          결제 대행 서비스 이용약관 동의 <span className="text-destructive">(필수)</span>
                        </span>
                        <button type="button" className="block text-xs text-muted-foreground hover:text-primary mt-1">
                          약관 보기 &gt;
                        </button>
                      </div>
                    </label>
                    {errors.paymentTerms && (
                      <p className="text-sm text-destructive pl-7">{errors.paymentTerms}</p>
                    )}

                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox
                        checked={agreements.privacyTerms}
                        onCheckedChange={(checked) => handleAgreementChange("privacyTerms", checked as boolean)}
                        className="mt-0.5"
                      />
                      <div>
                        <span className="text-sm text-foreground">
                          개인정보 제3자 제공 동의 <span className="text-destructive">(필수)</span>
                        </span>
                        <button type="button" className="block text-xs text-muted-foreground hover:text-primary mt-1">
                          약관 보기 &gt;
                        </button>
                      </div>
                    </label>
                    {errors.privacyTerms && (
                      <p className="text-sm text-destructive pl-7">{errors.privacyTerms}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 7. 결제하기 버튼 */}
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg font-bold"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  처리 중...
                </span>
              ) : (
                `${finalPrice.toLocaleString()}원 결제하기`
              )}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              공구가 성사되면 자동으로 결제가 진행됩니다.
              <br />
              공구 미성사 시 결제가 진행되지 않습니다.
            </p>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">로딩 중...</p>
          </div>
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  )
}

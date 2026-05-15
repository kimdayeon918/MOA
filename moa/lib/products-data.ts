export interface Product {
  id: string
  title: string
  description: string
  originalPrice: number
  discountPrice: number
  currentParticipants: number
  targetParticipants: number
  imageUrl: string
  images: string[]
  category: string
  endDate: string
  seller: {
    name: string
    rating: number
    reviewCount: number
  }
  specs: { label: string; value: string }[]
  deliveryInfo: string
}

export const products: Product[] = [
  {
    id: "1",
    title: "고효율 복합비료 20kg - 질소/인산/칼륨 균형",
    description: "질소, 인산, 칼륨이 균형있게 배합된 고효율 복합비료입니다. 토양 개선 효과가 뛰어나며, 작물의 생육을 촉진시킵니다. 친환경 농법에도 적합한 제품입니다.",
    originalPrice: 45000,
    discountPrice: 28000,
    currentParticipants: 78,
    targetParticipants: 100,
    imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format&fit=crop&q=60",
    ],
    category: "비료/퇴비",
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "농업자재마트",
      rating: 4.9,
      reviewCount: 567,
    },
    specs: [
      { label: "용량", value: "20kg" },
      { label: "성분비", value: "N-P-K 15-15-15" },
      { label: "사용량", value: "평당 50-100g" },
      { label: "적용작물", value: "채소, 과수, 화훼 전반" },
    ],
    deliveryInfo: "공구 성사 후 2-3일 내 배송",
  },
  {
    id: "2",
    title: "프리미엄 토마토 종자 1000립 - 고당도 품종",
    description: "당도가 높고 병충해에 강한 프리미엄 토마토 종자입니다. 발아율 95% 이상을 자랑하며, 초보 농가도 재배하기 쉽습니다. 다수확 품종으로 경제성이 뛰어납니다.",
    originalPrice: 85000,
    discountPrice: 52000,
    currentParticipants: 45,
    targetParticipants: 50,
    imageUrl: "https://images.unsplash.com/photo-1592921870789-04563d55041c?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1592921870789-04563d55041c?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=60",
    ],
    category: "종자/모종",
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "종묘상회",
      rating: 4.8,
      reviewCount: 234,
    },
    specs: [
      { label: "수량", value: "1000립" },
      { label: "발아율", value: "95% 이상" },
      { label: "재배기간", value: "정식 후 90-100일" },
      { label: "특성", value: "고당도, 내병성" },
    ],
    deliveryInfo: "공구 성사 후 3-5일 내 배송",
  },
  {
    id: "3",
    title: "충전식 전동 분무기 20L - 농약살포용",
    description: "충전식 배터리로 작동하는 전동 분무기입니다. 20L 대용량 탱크로 넓은 면적을 효율적으로 살포할 수 있습니다. 무게 분산 설계로 장시간 작업에도 피로감이 적습니다.",
    originalPrice: 180000,
    discountPrice: 125000,
    currentParticipants: 32,
    targetParticipants: 40,
    imageUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format&fit=crop&q=60",
    ],
    category: "농기계/장비",
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "농기구센터",
      rating: 4.7,
      reviewCount: 189,
    },
    specs: [
      { label: "용량", value: "20L" },
      { label: "배터리", value: "리튬이온 12V" },
      { label: "작업시간", value: "완충 시 6시간" },
      { label: "분사거리", value: "최대 8m" },
    ],
    deliveryInfo: "공구 성사 후 3-5일 내 배송",
  },
  {
    id: "4",
    title: "친환경 생물농약 - 진딧물/응애 전용",
    description: "천연 성분으로 만든 친환경 생물농약입니다. 진딧물, 응애 등 해충 방제에 효과적이며, 수확 전날까지 사용 가능합니다. 유기농 인증 농가에서도 사용할 수 있습니다.",
    originalPrice: 35000,
    discountPrice: 22000,
    currentParticipants: 88,
    targetParticipants: 100,
    imageUrl: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format&fit=crop&q=60",
    ],
    category: "농약/방제",
    endDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "친환경농자재",
      rating: 4.8,
      reviewCount: 456,
    },
    specs: [
      { label: "용량", value: "500ml" },
      { label: "적용해충", value: "진딧물, 응애, 총채벌레" },
      { label: "희석배율", value: "500-1000배" },
      { label: "안전사용기준", value: "수확 1일 전" },
    ],
    deliveryInfo: "공구 성사 후 2-3일 내 배송",
  },
  {
    id: "5",
    title: "농산물 포장박스 100매 - 5kg 과일용",
    description: "과일 출하용 친환경 포장박스입니다. 튼튼한 골판지 재질로 운송 중 상품 보호에 탁월합니다. 깔끔한 디자인으로 농산물 브랜드 가치를 높여줍니다.",
    originalPrice: 120000,
    discountPrice: 75000,
    currentParticipants: 65,
    targetParticipants: 80,
    imageUrl: "https://images.unsplash.com/photo-1607742365744-a06cf60ce5dc?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1607742365744-a06cf60ce5dc?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop&q=60",
    ],
    category: "포장/유통",
    endDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "포장자재몰",
      rating: 4.9,
      reviewCount: 321,
    },
    specs: [
      { label: "수량", value: "100매" },
      { label: "규격", value: "5kg용 (320x240x130mm)" },
      { label: "재질", value: "친환경 골판지" },
      { label: "인쇄", value: "무지/맞춤인쇄 가능" },
    ],
    deliveryInfo: "공구 성사 후 2-3일 내 배송",
  },
  {
    id: "6",
    title: "비닐하우스 비닐 0.1mm x 100m - 장수필름",
    description: "내구성이 뛰어난 장수 비닐하우스 필름입니다. 자외선 차단 및 보온 효과가 우수하며, 5년 이상 사용 가능합니다. 농가 시설비 절감에 효과적입니다.",
    originalPrice: 280000,
    discountPrice: 195000,
    currentParticipants: 42,
    targetParticipants: 60,
    imageUrl: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format&fit=crop&q=60",
    ],
    category: "시설자재",
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "농자재할인마트",
      rating: 4.6,
      reviewCount: 234,
    },
    specs: [
      { label: "두께", value: "0.1mm" },
      { label: "길이", value: "100m" },
      { label: "폭", value: "선택가능 (5m/7m/10m)" },
      { label: "내구연한", value: "5년 이상" },
    ],
    deliveryInfo: "공구 성사 후 3-5일 내 배송",
  },
  {
    id: "7",
    title: "유기질 퇴비 40L - 완숙 발효퇴비",
    description: "완숙 발효된 프리미엄 유기질 퇴비입니다. 토양 미생물 활성화와 지력 증진에 탁월한 효과가 있습니다. 악취가 없어 사용이 편리합니다.",
    originalPrice: 25000,
    discountPrice: 15000,
    currentParticipants: 120,
    targetParticipants: 150,
    imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&auto=format&fit=crop&q=60",
    ],
    category: "비료/퇴비",
    endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "유기농자재",
      rating: 4.7,
      reviewCount: 892,
    },
    specs: [
      { label: "용량", value: "40L" },
      { label: "원료", value: "우분, 계분, 톱밥" },
      { label: "유기물 함량", value: "70% 이상" },
      { label: "사용량", value: "평당 2-3kg" },
    ],
    deliveryInfo: "공구 성사 후 2-3일 내 배송",
  },
  {
    id: "8",
    title: "고추 모종 100주 - 청양고추 품종",
    description: "매운맛이 강하고 수확량이 많은 청양고추 모종입니다. 병충해에 강하고 재배가 용이하여 초보 농가에게도 추천합니다. 건강한 묘로 성장률이 높습니다.",
    originalPrice: 50000,
    discountPrice: 32000,
    currentParticipants: 56,
    targetParticipants: 70,
    imageUrl: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=800&auto=format&fit=crop&q=60",
    images: [
      "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=800&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1592921870789-04563d55041c?w=800&auto=format&fit=crop&q=60",
    ],
    category: "종자/모종",
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    seller: {
      name: "종묘상회",
      rating: 4.8,
      reviewCount: 678,
    },
    specs: [
      { label: "수량", value: "100주" },
      { label: "품종", value: "청양고추" },
      { label: "정식시기", value: "4-5월" },
      { label: "수확시기", value: "정식 후 60-70일" },
    ],
    deliveryInfo: "공구 성사 후 1-2일 내 배송 (신선배송)",
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "전체") return products
  return products.filter((p) => p.category === category)
}

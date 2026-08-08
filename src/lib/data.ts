import heroFarmer from "@/assets/hero-farmer.jpg";
import farmer1 from "@/assets/farmer-1.jpg";
import farmer2 from "@/assets/farmer-2.jpg";
import farmer3 from "@/assets/farmer-3.jpg";
import cropTomato from "@/assets/crop-tomato.jpg";
import cropOnion from "@/assets/crop-onion.jpg";
import cropBrinjal from "@/assets/crop-brinjal.jpg";
import cropChilli from "@/assets/crop-chilli.jpg";

export { heroFarmer };

export type TrustLevel = "registered" | "verified" | "trusted";
export type CropStatus = "available" | "harvesting-soon" | "sold-out";

export type Farmer = {
  id: string;
  farmNameTa: string;
  farmNameEn: string;
  nameTa: string;
  nameEn: string;
  photo: string;
  trust: TrustLevel;
  districtTa: string;
  districtEn: string;
  villageTa: string;
  villageEn: string;
  taluk: string;
  distanceKm: number;
  rating: number;
  reviews: number;
  deliveries: number;
  members: { nameTa: string; nameEn: string; relTa: string; relEn: string; perms: string[] }[];
};

export const farmers: Farmer[] = [
  {
    id: "f1",
    farmNameTa: "முருகன் பண்ணை",
    farmNameEn: "Murugan Farm",
    nameTa: "ஆர். முருகன்",
    nameEn: "R. Murugan",
    photo: farmer1,
    trust: "trusted",
    districtTa: "கோயம்புத்தூர்",
    districtEn: "Coimbatore",
    villageTa: "தொண்டாமுத்தூர்",
    villageEn: "Thondamuthur",
    taluk: "Thondamuthur",
    distanceKm: 4.2,
    rating: 4.9,
    reviews: 128,
    deliveries: 214,
    members: [
      {
        nameTa: "செல்வி",
        nameEn: "Selvi",
        relTa: "மனைவி",
        relEn: "Wife",
        perms: ["view-crops", "add-crops", "manage-orders"],
      },
      {
        nameTa: "கார்த்திக்",
        nameEn: "Karthik",
        relTa: "மகன்",
        relEn: "Son",
        perms: ["view-crops", "manage-bookings"],
      },
    ],
  },
  {
    id: "f2",
    farmNameTa: "லட்சுமி பண்ணை",
    farmNameEn: "Lakshmi Farm",
    nameTa: "கே. லட்சுமி",
    nameEn: "K. Lakshmi",
    photo: farmer2,
    trust: "verified",
    districtTa: "ஈரோடு",
    districtEn: "Erode",
    villageTa: "சத்தியமங்கலம்",
    villageEn: "Sathyamangalam",
    taluk: "Sathyamangalam",
    distanceKm: 12.6,
    rating: 4.7,
    reviews: 86,
    deliveries: 91,
    members: [
      {
        nameTa: "அருண்",
        nameEn: "Arun",
        relTa: "மகன்",
        relEn: "Son",
        perms: ["view-crops", "add-crops"],
      },
    ],
  },
  {
    id: "f3",
    farmNameTa: "வேலு பண்ணை",
    farmNameEn: "Velu Farm",
    nameTa: "எஸ். வேலு",
    nameEn: "S. Velu",
    photo: farmer3,
    trust: "verified",
    districtTa: "திருப்பூர்",
    districtEn: "Tiruppur",
    villageTa: "அவினாசி",
    villageEn: "Avinashi",
    taluk: "Avinashi",
    distanceKm: 21.4,
    rating: 4.6,
    reviews: 54,
    deliveries: 47,
    members: [],
  },
  {
    id: "f4",
    farmNameTa: "பாண்டியன் பண்ணை",
    farmNameEn: "Pandian Farm",
    nameTa: "எம். பாண்டியன்",
    nameEn: "M. Pandian",
    photo: farmer1,
    trust: "registered",
    districtTa: "சேலம்",
    districtEn: "Salem",
    villageTa: "ஆத்தூர்",
    villageEn: "Attur",
    taluk: "Attur",
    distanceKm: 68.3,
    rating: 4.4,
    reviews: 22,
    deliveries: 18,
    members: [],
  },
];

export function getFarmer(id: string): Farmer {
  return farmers.find((f) => f.id === id) ?? farmers[0]!;
}

export type Crop = {
  id: string;
  nameTa: string;
  nameEn: string;
  emoji: string;
  image: string;
  farmerId: string;
  status: CropStatus;
  unit: "kg" | "crate" | "bag";
  quantity: number;
  startPrice: number;
  currentBid: number;
  buyNowPrice: number;
  auctionEndsInMinutes: number;
  harvestDateTa: string;
  harvestDateEn: string;
  estimatedQuantity?: number;
  preBooked?: number;
  nextHarvestTa?: string;
  nextHarvestEn?: string;
  vehicleTa: string;
  vehicleEn: string;
  vehicleReasonTa: string;
  vehicleReasonEn: string;
};

export const crops: Crop[] = [
  {
    id: "c1",
    nameTa: "தக்காளி",
    nameEn: "Tomato",
    emoji: "🍅",
    image: cropTomato,
    farmerId: "f1",
    status: "available",
    unit: "kg",
    quantity: 250,
    startPrice: 38,
    currentBid: 40,
    buyNowPrice: 42,
    auctionEndsInMinutes: 18,
    harvestDateTa: "இன்று காலை அறுவடை",
    harvestDateEn: "Harvested this morning",
    vehicleTa: "மினி பிக்கப்",
    vehicleEn: "Mini Pickup",
    vehicleReasonTa: "250 கிலோ, 4.2 கி.மீ தூரம் — சாதாரண வாகனம் போதும்",
    vehicleReasonEn: "250 kg over 4.2 km — a normal vehicle is enough",
  },
  {
    id: "c2",
    nameTa: "சின்ன வெங்காயம்",
    nameEn: "Small Onion",
    emoji: "🧅",
    image: cropOnion,
    farmerId: "f2",
    status: "available",
    unit: "kg",
    quantity: 480,
    startPrice: 52,
    currentBid: 56,
    buyNowPrice: 58,
    auctionEndsInMinutes: 30,
    harvestDateTa: "நேற்று அறுவடை",
    harvestDateEn: "Harvested yesterday",
    vehicleTa: "மினி லாரி",
    vehicleEn: "Mini Truck",
    vehicleReasonTa: "480 கிலோ, 12.6 கி.மீ — மினி லாரி சிக்கனமானது",
    vehicleReasonEn: "480 kg over 12.6 km — a mini truck is most economical",
  },
  {
    id: "c3",
    nameTa: "கத்திரிக்காய்",
    nameEn: "Brinjal",
    emoji: "🍆",
    image: cropBrinjal,
    farmerId: "f3",
    status: "harvesting-soon",
    unit: "kg",
    quantity: 0,
    startPrice: 30,
    currentBid: 30,
    buyNowPrice: 32,
    auctionEndsInMinutes: 15,
    harvestDateTa: "எதிர்பார்க்கும் அறுவடை: ஆகஸ்ட் 15",
    harvestDateEn: "Expected harvest: 15 August",
    estimatedQuantity: 300,
    preBooked: 120,
    vehicleTa: "மினி லாரி",
    vehicleEn: "Mini Truck",
    vehicleReasonTa: "மென்மையான காய் — கவனமாக ஏற்ற வேண்டும்",
    vehicleReasonEn: "Soft produce — needs careful loading",
  },
  {
    id: "c4",
    nameTa: "பச்சை மிளகாய்",
    nameEn: "Green Chilli",
    emoji: "🌶️",
    image: cropChilli,
    farmerId: "f1",
    status: "available",
    unit: "kg",
    quantity: 120,
    startPrice: 46,
    currentBid: 48,
    buyNowPrice: 50,
    auctionEndsInMinutes: 60,
    harvestDateTa: "இன்று அறுவடை",
    harvestDateEn: "Harvested today",
    vehicleTa: "இரு சக்கர வாகனம்",
    vehicleEn: "Two Wheeler",
    vehicleReasonTa: "சிறிய அளவு, அருகில் உள்ள வாங்குபவர்",
    vehicleReasonEn: "Small load, nearby buyer",
  },
  {
    id: "c5",
    nameTa: "தக்காளி (நாட்டு)",
    nameEn: "Country Tomato",
    emoji: "🍅",
    image: cropTomato,
    farmerId: "f4",
    status: "sold-out",
    unit: "kg",
    quantity: 0,
    startPrice: 36,
    currentBid: 44,
    buyNowPrice: 44,
    auctionEndsInMinutes: 0,
    harvestDateTa: "விற்பனை முடிந்தது",
    harvestDateEn: "Sold out",
    nextHarvestTa: "அடுத்த அறுவடை: ஆகஸ்ட் 22",
    nextHarvestEn: "Next harvest: 22 August",
    vehicleTa: "மினி பிக்கப்",
    vehicleEn: "Mini Pickup",
    vehicleReasonTa: "வழக்கமான கொள்முதல்",
    vehicleReasonEn: "Standard procurement",
  },
  {
    id: "c6",
    nameTa: "சின்ன வெங்காயம் (வரவிருக்கும்)",
    nameEn: "Small Onion (upcoming)",
    emoji: "🧅",
    image: cropOnion,
    farmerId: "f2",
    status: "harvesting-soon",
    unit: "bag",
    quantity: 0,
    startPrice: 50,
    currentBid: 50,
    buyNowPrice: 54,
    auctionEndsInMinutes: 30,
    harvestDateTa: "எதிர்பார்க்கும் அறுவடை: ஆகஸ்ட் 19",
    harvestDateEn: "Expected harvest: 19 August",
    estimatedQuantity: 200,
    preBooked: 40,
    vehicleTa: "லாரி",
    vehicleEn: "Lorry",
    vehicleReasonTa: "மொத்த மூட்டைகள்",
    vehicleReasonEn: "Bulk bags",
  },
];

export function getCrop(id: string): Crop | undefined {
  return crops.find((c) => c.id === id);
}

export type MarketPrice = {
  cropTa: string;
  cropEn: string;
  emoji: string;
  today: number;
  yesterday: number;
  marketTa: string;
  marketEn: string;
  trend: number[];
};

export const marketPrices: MarketPrice[] = [
  {
    cropTa: "தக்காளி",
    cropEn: "Tomato",
    emoji: "🍅",
    today: 42,
    yesterday: 39,
    marketTa: "கோயம்புத்தூர் உழவர் சந்தை",
    marketEn: "Coimbatore Uzhavar Sandhai",
    trend: [36, 37, 39, 38, 40, 39, 42],
  },
  {
    cropTa: "சின்ன வெங்காயம்",
    cropEn: "Small Onion",
    emoji: "🧅",
    today: 58,
    yesterday: 61,
    marketTa: "ஈரோடு சந்தை",
    marketEn: "Erode Market",
    trend: [64, 63, 62, 60, 61, 61, 58],
  },
  {
    cropTa: "கத்திரிக்காய்",
    cropEn: "Brinjal",
    emoji: "🍆",
    today: 32,
    yesterday: 32,
    marketTa: "திருப்பூர் சந்தை",
    marketEn: "Tiruppur Market",
    trend: [30, 31, 31, 33, 32, 32, 32],
  },
  {
    cropTa: "பச்சை மிளகாய்",
    cropEn: "Green Chilli",
    emoji: "🌶️",
    today: 50,
    yesterday: 46,
    marketTa: "சேலம் சந்தை",
    marketEn: "Salem Market",
    trend: [44, 45, 45, 46, 47, 46, 50],
  },
  {
    cropTa: "தேங்காய்",
    cropEn: "Coconut",
    emoji: "🥥",
    today: 26,
    yesterday: 25,
    marketTa: "பொள்ளாச்சி சந்தை",
    marketEn: "Pollachi Market",
    trend: [24, 24, 25, 25, 25, 25, 26],
  },
];

export type TransportPartner = {
  id: string;
  nameTa: string;
  nameEn: string;
  distanceKm: number;
  vehicleTa: string;
  vehicleEn: string;
  quote: number;
  etaTa: string;
  etaEn: string;
  pickupTa: string;
  pickupEn: string;
  rating: number;
  reviews: number;
  refrigerated: boolean;
  available: boolean;
};

export const transportPartners: TransportPartner[] = [
  {
    id: "t1",
    nameTa: "குமார் டிரான்ஸ்போர்ட்",
    nameEn: "Kumar Transport",
    distanceKm: 3,
    vehicleTa: "மினி பிக்கப் (1 டன்)",
    vehicleEn: "Mini Pickup (1 ton)",
    quote: 1250,
    etaTa: "2 மணி நேரம்",
    etaEn: "2 hours",
    pickupTa: "இன்று மாலை 4 மணி",
    pickupEn: "Today 4:00 PM",
    rating: 4.8,
    reviews: 96,
    refrigerated: false,
    available: true,
  },
  {
    id: "t2",
    nameTa: "அக்ரோ எக்ஸ்பிரஸ்",
    nameEn: "Agro Express",
    distanceKm: 5,
    vehicleTa: "குளிர்பதன வாகனம்",
    vehicleEn: "Refrigerated Vehicle",
    quote: 1980,
    etaTa: "3 மணி நேரம்",
    etaEn: "3 hours",
    pickupTa: "இன்று மாலை 5 மணி",
    pickupEn: "Today 5:00 PM",
    rating: 4.9,
    reviews: 142,
    refrigerated: true,
    available: true,
  },
  {
    id: "t3",
    nameTa: "கிரீன் லாஜிஸ்டிக்ஸ்",
    nameEn: "Green Logistics",
    distanceKm: 8,
    vehicleTa: "லாரி (4 டன்)",
    vehicleEn: "Lorry (4 ton)",
    quote: 2450,
    etaTa: "4 மணி நேரம்",
    etaEn: "4 hours",
    pickupTa: "நாளை காலை 7 மணி",
    pickupEn: "Tomorrow 7:00 AM",
    rating: 4.6,
    reviews: 61,
    refrigerated: false,
    available: true,
  },
  {
    id: "t4",
    nameTa: "வேளாண் டிராக்டர் சேவை",
    nameEn: "Velaan Tractor Service",
    distanceKm: 11,
    vehicleTa: "டிராக்டர் + டிரெய்லர்",
    vehicleEn: "Tractor + Trailer",
    quote: 900,
    etaTa: "5 மணி நேரம்",
    etaEn: "5 hours",
    pickupTa: "நாளை காலை 9 மணி",
    pickupEn: "Tomorrow 9:00 AM",
    rating: 4.3,
    reviews: 28,
    refrigerated: false,
    available: false,
  },
];

export type Demand = {
  id: string;
  cropTa: string;
  cropEn: string;
  quantity: number;
  unit: string;
  districtTa: string;
  districtEn: string;
  areaTa: string;
  areaEn: string;
  neededTa: string;
  neededEn: string;
  buyerTa: string;
  buyerEn: string;
};

export const demands: Demand[] = [
  {
    id: "d1",
    cropTa: "தக்காளி",
    cropEn: "Tomato",
    quantity: 400,
    unit: "kg",
    districtTa: "கோயம்புத்தூர்",
    districtEn: "Coimbatore",
    areaTa: "கணபதி",
    areaEn: "Ganapathy",
    neededTa: "ஆகஸ்ட் 10 காலை",
    neededEn: "10 August, morning",
    buyerTa: "ஸ்ரீ அன்னபூரணா ஹோட்டல்",
    buyerEn: "Sri Annapoorna Hotel",
  },
  {
    id: "d2",
    cropTa: "சின்ன வெங்காயம்",
    cropEn: "Small Onion",
    quantity: 250,
    unit: "kg",
    districtTa: "ஈரோடு",
    districtEn: "Erode",
    areaTa: "பெருந்துறை",
    areaEn: "Perundurai",
    neededTa: "ஆகஸ்ட் 12",
    neededEn: "12 August",
    buyerTa: "அமுதம் மளிகை கடை",
    buyerEn: "Amudham Grocery Store",
  },
  {
    id: "d3",
    cropTa: "பச்சை மிளகாய்",
    cropEn: "Green Chilli",
    quantity: 80,
    unit: "kg",
    districtTa: "திருப்பூர்",
    districtEn: "Tiruppur",
    areaTa: "அவினாசி சாலை",
    areaEn: "Avinashi Road",
    neededTa: "நாளை",
    neededEn: "Tomorrow",
    buyerTa: "கோகுலம் மெஸ்",
    buyerEn: "Gokulam Mess",
  },
];

export const districts = [
  { ta: "கோயம்புத்தூர்", en: "Coimbatore" },
  { ta: "ஈரோடு", en: "Erode" },
  { ta: "திருப்பூர்", en: "Tiruppur" },
  { ta: "சேலம்", en: "Salem" },
  { ta: "நாமக்கல்", en: "Namakkal" },
  { ta: "கரூர்", en: "Karur" },
];

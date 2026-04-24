export interface Service {
  id: string;
  type: "hospital" | "pharmacy" | "e-rickshaw" | "food";
  name: string;
  phone: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  openingHours: string;
  verified: boolean;
}

// Ye tumhara actual data hai (isko freely modify kar sakte ho)
export const initialServices: Service[] = [
  {
    id: "h101",
    type: "hospital",
    name: "District hospital Banda",
    phone: "93079 54926",
    address: "Government Hospital Civil Lines, Banda, Uttar Pradesh 210001, ",
    location: { lat: 25.49105, lng: 80.33491 },
    openingHours: "24x7",
    verified: true,
  },
  {
    id: "h102",
    type: "hospital",
    name: "Government Ayurvedic College and Hospital",
    phone: "+91-6306954243",
    address: "Banda road , Atarra-Banda",
    location: { lat: 25.29490, lng: 80.56418 },
    openingHours: "8:00 AM - 10:00 PM",
    verified: true,
  },
  {
    id: "p101",
    type: "pharmacy",
    name: "Sitaram Medical Store",
    phone: "+91-9876543220",
    address: "Sitaram Medical Store, 7HQG+3CP, Tulsi Nagar Rd, Atarra, Uttar Pradesh 210201",
    location: { lat: 25.28803, lng: 80.57595 },
    openingHours: "7:00 AM - 11:00 PM",
    verified: true,
  },
  {
    id: "p102",
    type: "pharmacy",
    name: "Kanchan Medical Store",
    phone: "+91-8429080560",
    address: "Bus Stand, 06, Banda Road, Atarra, Madhya Pradesh 210201",
    location: { lat: 25.29262, lng: 80.56741 },
    openingHours: "7:00 AM - 11:00 PM",
    verified: true,
  },
  {
    id: "p103",
    type: "pharmacy",
    name: "chuniya Dai Medical Store",
    phone: "+91-7234094010",
    address: "7HQG+68V, Baur Bazar, Atarra, Uttar Pradesh 210201",
    location: { lat: 25.28824, lng: 80.57580 },
    openingHours: "7:00 AM - 11:00 PM",
    verified: true,
  },
  {
    id: "e101",
    type: "e-rickshaw",
    name: "Quick Rides E-Rickshaw",
    phone: "+91 91125 94017",
    address: "Atarra, Uttar Pradesh 210201",
    location: { lat: 25.28694, lng: 80.57444 },
    openingHours: "24x7",
    verified: true,
  },
  {
    id: "e102",
    type: "e-rickshaw",
    name: "Campus Connect Transport 1",
    phone: "+91 84678 13369",
    address: "Atarra, Uttar Pradesh 210201",
    location: { lat: 25.28694, lng: 80.57444 },
    openingHours: "24x7",
    verified: true,
  },
  {
    id: "e103",
    type: "e-rickshaw",
    name: "Campus Connect Transport 2",
    phone: "+91-85428 10762",
    address: "Atarra, Uttar Pradesh 210201",
    location: { lat: 25.28694, lng: 80.57444 },
    openingHours: "24x7",
    verified: true,
  },
  {
    id: "f101",
    type: "food",
    name: "Tasty Bites Restaurant",
    phone: "+91-9876543240",
    address: "College Road, Food Street",
    location: { lat: 26.7610, lng: 88.3955 },
    openingHours: "10:00 AM - 11:00 PM",
    verified: true,
  },
  {
    id: "f102",
    type: "food",
    name: "Campus Cafe",
    phone: "+91-9876543241",
    address: "Inside University Campus",
    location: { lat: 26.7602, lng: 88.3947 },
    openingHours: "7:00 AM - 9:00 PM",
    verified: true,
  },
  {
    id: "f103",
    type: "food",
    name: "Fast Food Corner",
    phone: "+91-9876543242",
    address: "Near Library Building",
    location: { lat: 26.7607, lng: 88.3951 },
    openingHours: "11:00 AM - 10:00 PM",
    verified: false,
  },
];

// ✅ Auto-refresh fix: har baar naya data use karega (no manual clear needed)
export const initializeServices = () => {
  localStorage.setItem("services", JSON.stringify(initialServices));
};

// Get all services
export const getServices = (): Service[] => {
  const stored = localStorage.getItem("services");
  return stored ? JSON.parse(stored) : initialServices;
};

// Save services
export const saveServices = (services: Service[]) => {
  localStorage.setItem("services", JSON.stringify(services));
};

// Get service by ID
export const getServiceById = (id: string): Service | undefined => {
  const services = getServices();
  return services.find((service) => service.id === id);
};

// Debug log (optional, helps confirm file is loaded)
console.log("✅ data.ts loaded and initialized with latest data:", initialServices);

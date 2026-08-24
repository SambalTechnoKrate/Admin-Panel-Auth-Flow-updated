// Mock data for the Property Management module.
// Swap `properties` for a real API call whenever the backend is ready —
// every screen reads from this shape only.

export const properties = [
  {
    id: "PRO-101",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=400&auto=format&fit=crop",
    title: "2 BHK Apartment in Whitefield",
    propertyType: "Apartment",
    listingType: "Rent",
    location: "Whitefield, Bangalore",
    price: "₹25,000",
    priceUnit: "/month",
    postedOn: "12/01/2026",
    status: "Approved",
    addedBy: "Shree Ram Properties",
    bedrooms: 2,
    bathrooms: 2,
    carpetArea: "1100 sq ft",
    furnishing: "Semi Furnished",
    reraNumber: "RERA/KA/01/2023/1234",
    ageOfProperty: "2 - 5 years",
  },
  {
    id: "PRO-102",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400&auto=format&fit=crop",
    title: "3 BHK Villa in Bandra West",
    propertyType: "Villa",
    listingType: "Sale",
    location: "Bandra West, Mumbai",
    price: "₹1,85,00,000",
    priceUnit: "",
    postedOn: "18/01/2026",
    status: "Pending",
    addedBy: "Bandra West Estates",
    bedrooms: 3,
    bathrooms: 3,
    carpetArea: "2200 sq ft",
    furnishing: "Unfurnished",
    reraNumber: "RERA/MH/02/2023/5521",
    ageOfProperty: "0 - 1 year",
  },
  {
    id: "PRO-103",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=400&auto=format&fit=crop",
    title: "Commercial Space on Sarjapur Road",
    propertyType: "Commercial",
    listingType: "Sale",
    location: "Sarjapur Road, Bangalore",
    price: "₹32,00,000",
    priceUnit: "",
    postedOn: "22/01/2026",
    status: "Rejected",
    addedBy: "Sarjapur Realty Hub",
    bedrooms: "-",
    bathrooms: 2,
    carpetArea: "1600 sq ft",
    furnishing: "Unfurnished",
    reraNumber: "RERA/KA/03/2023/7788",
    ageOfProperty: "5 - 10 years",
  },
  {
    id: "PRO-104",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=400&auto=format&fit=crop",
    title: "2 BHK Apartment in Mysore",
    propertyType: "Apartment",
    listingType: "Rent",
    location: "Mysore, Karnataka",
    price: "₹75,000",
    priceUnit: "/month",
    postedOn: "01/02/2026",
    status: "Approved",
    addedBy: "Mysore Nest Homes",
    bedrooms: 2,
    bathrooms: 2,
    carpetArea: "1250 sq ft",
    furnishing: "Fully Furnished",
    reraNumber: "RERA/KA/04/2023/3391",
    ageOfProperty: "2 - 5 years",
  },
  {
    id: "PRO-105",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=400&auto=format&fit=crop",
    title: "3 BHK Apartment in Worli",
    propertyType: "Apartment",
    listingType: "Sale",
    location: "Worli, Mumbai",
    price: "₹95,00,000",
    priceUnit: "",
    postedOn: "08/02/2026",
    status: "Approved",
    addedBy: "Worli Skyline Homes",
    bedrooms: 3,
    bathrooms: 3,
    carpetArea: "1800 sq ft",
    furnishing: "Semi Furnished",
    reraNumber: "RERA/MH/05/2023/9021",
    ageOfProperty: "0 - 1 year",
  },
  {
    id: "PRO-106",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=400&auto=format&fit=crop",
    title: "4 BHK House in MG Road",
    propertyType: "House",
    listingType: "Sale",
    location: "MG Road, Pune",
    price: "₹2,10,00,000",
    priceUnit: "",
    postedOn: "04/02/2026",
    status: "Approved",
    addedBy: "Pune Prime Homes",
    bedrooms: 4,
    bathrooms: 4,
    carpetArea: "2600 sq ft",
    furnishing: "Fully Furnished",
    reraNumber: "RERA/MH/06/2023/4471",
    ageOfProperty: "2 - 5 years",
  },
  {
    id: "PRO-107",
    image:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=400&auto=format&fit=crop",
    title: "2 BHK Villa in Andheri East",
    propertyType: "Villa",
    listingType: "Sale",
    location: "Andheri East, Mumbai",
    price: "₹45,000",
    priceUnit: "/month",
    postedOn: "04/02/2026",
    status: "Rejected",
    addedBy: "Andheri Nest Realty",
    bedrooms: 2,
    bathrooms: 2,
    carpetArea: "1150 sq ft",
    furnishing: "Unfurnished",
    reraNumber: "RERA/MH/07/2023/1187",
    ageOfProperty: "5 - 10 years",
  },
  {
    id: "PRO-108",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=400&auto=format&fit=crop",
    title: "2 BHK Apartment in Cyber City",
    propertyType: "Apartment",
    listingType: "Sale",
    location: "Cyber City, Gurugram",
    price: "₹25,000",
    priceUnit: "/month",
    postedOn: "04/02/2026",
    status: "Approved",
    addedBy: "Gurugram Homes Co.",
    bedrooms: 2,
    bathrooms: 2,
    carpetArea: "1050 sq ft",
    furnishing: "Semi Furnished",
    reraNumber: "RERA/HR/08/2023/6642",
    ageOfProperty: "0 - 1 year",
  },
];

// src/data/properties.js

export const dashboardStats = [
  { 
    label: "Total Users", 
    value: "24,580", 
    trend: "+11.01%", 
    tone: "green"
  },
  { 
    label: "Total Properties", 
    value: "1,245", 
    trend: "+3.11%", 
    tone: "blue"
  },
  { 
    label: "Active Listings", 
    value: "8,932", 
    trend: "+18.2%", 
    tone: "purple"
  },
  { 
    label: "Revenue", 
    value: "₹12.8L", 
    trend: "+12.7%", 
    tone: "teal"
  }
];

export const growthSeries = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  listings: [850, 920, 1100, 1250, 1400, 1600, 1750],
  users: [400, 480, 550, 620, 700, 780, 850]
};

export const revenueSeries = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  values: [1200, 1800, 2200, 2800, 3400, 4200, 5000]
};

export const recentActivity = [
  { text: "New property 2BHK Apartment in Bangalore approved by Admin", time: "10 min ago", tone: "green" },
  { text: "New user John Doe registered", time: "25 min ago", tone: "blue" },
  { text: "Priya Sharma listed a new property in Bandra West", time: "10 min ago", tone: "purple" },
  { text: "Payment of ₹12,500 received from Green Valley Realty", time: "3 hours ago", tone: "teal" }
];

export const listingStatusOverview = [
  { label: "Active", value: 12456, tone: "green" },
  { label: "Pending", value: 3210, tone: "amber" },
  { label: "Rejected", value: 980, tone: "red" },
  { label: "Expired", value: 1119, tone: "gray" }
];
export function getPropertyById(id) {
  return properties.find((p) => p.id === id);
}

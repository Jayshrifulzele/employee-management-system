export const locationData = {
  India: {
    Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
    Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    Delhi: ["New Delhi", "Dwarka", "Rohini"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
    Telangana: ["Hyderabad", "Warangal"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Noida", "Varanasi"],
    "West Bengal": ["Kolkata", "Howrah", "Durgapur"],
    Rajasthan: ["Jaipur", "Jodhpur", "Udaipur"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur"],
  },

  USA: {
    California: ["Los Angeles", "San Francisco", "San Diego"],
    Texas: ["Houston", "Austin", "Dallas"],
    "New York": ["New York City", "Buffalo", "Albany"],
    Florida: ["Miami", "Orlando", "Tampa"],
  },

  "United Kingdom": {
    England: ["London", "Manchester", "Birmingham"],
    Scotland: ["Edinburgh", "Glasgow"],
    Wales: ["Cardiff", "Swansea"],
  },

  Canada: {
    Ontario: ["Toronto", "Ottawa"],
    "British Columbia": ["Vancouver", "Victoria"],
    Quebec: ["Montreal", "Quebec City"],
  },

  Australia: {
    "New South Wales": ["Sydney", "Newcastle"],
    Victoria: ["Melbourne", "Geelong"],
    Queensland: ["Brisbane", "Gold Coast"],
  },

  "United Arab Emirates": {
    Dubai: ["Dubai"],
    "Abu Dhabi": ["Abu Dhabi", "Al Ain"],
  },

  Spain: {
    Madrid: ["Madrid"],
    Catalonia: ["Barcelona", "Girona"],
    Andalusia: ["Seville", "Malaga"],
  },
};

// Get states based on selected country
export const getStates = (country) => {
  return Object.keys(locationData[country] || {});
};

// Get cities based on selected country and state
export const getCities = (country, state) => {
  return locationData[country]?.[state] || [];
};
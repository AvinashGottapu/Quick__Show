const theatersData = {
  mumbai: [
    {
      cinema_id: "mum1",
      cinema_name: "PVR Juhu",
      address: "Juhu Beach Road, Juhu",
      city: "Mumbai",
      state: "Maharashtra",
      lat: 19.1075,
      lon: 72.8263,
      distance: 2.1,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "mum2",
      cinema_name: "INOX R City",
      address: "R City Mall, Ghatkopar West",
      city: "Mumbai",
      state: "Maharashtra",
      lat: 19.0986,
      lon: 72.9158,
      distance: 4.3,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "mum3",
      cinema_name: "Cinépolis Andheri",
      address: "Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      lat: 19.1367,
      lon: 72.8277,
      distance: 3.5,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "mum4",
      cinema_name: "PVR Phoenix",
      address: "Phoenix Palladium, Lower Parel",
      city: "Mumbai",
      state: "Maharashtra",
      lat: 18.9946,
      lon: 72.8258,
      distance: 6.2,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  delhi: [
    {
      cinema_id: "del1",
      cinema_name: "PVR Saket",
      address: "Select Citywalk, Saket",
      city: "Delhi",
      state: "Delhi",
      lat: 28.5286,
      lon: 77.2197,
      distance: 1.9,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "del2",
      cinema_name: "INOX Nehru Place",
      address: "Nehru Place Metro Walk",
      city: "Delhi",
      state: "Delhi",
      lat: 28.5483,
      lon: 77.2507,
      distance: 3.4,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "del3",
      cinema_name: "Cinépolis Janakpuri",
      address: "District Centre, Janakpuri",
      city: "Delhi",
      state: "Delhi",
      lat: 28.6292,
      lon: 77.0815,
      distance: 5.1,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "del4",
      cinema_name: "PVR Rohini",
      address: "Unity One Mall, Rohini",
      city: "Delhi",
      state: "Delhi",
      lat: 28.7196,
      lon: 77.1021,
      distance: 7.8,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  bangalore: [
    {
      cinema_id: "blr1",
      cinema_name: "PVR Orion Mall",
      address: "Orion Mall, Rajajinagar",
      city: "Bangalore",
      state: "Karnataka",
      lat: 13.0108,
      lon: 77.5548,
      distance: 2.5,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "blr2",
      cinema_name: "INOX Garuda Mall",
      address: "MG Road",
      city: "Bangalore",
      state: "Karnataka",
      lat: 12.9716,
      lon: 77.5946,
      distance: 1.6,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "blr3",
      cinema_name: "Cinépolis Whitefield",
      address: "Forum Value Mall, Whitefield",
      city: "Bangalore",
      state: "Karnataka",
      lat: 12.9698,
      lon: 77.7499,
      distance: 8.4,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "blr4",
      cinema_name: "PVR Forum Mall",
      address: "Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      lat: 12.9352,
      lon: 77.6245,
      distance: 4.9,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  chennai: [
    {
      cinema_id: "che1",
      cinema_name: "PVR VR Mall",
      address: "VR Mall, Anna Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      lat: 13.0843,
      lon: 80.2187,
      distance: 3.2,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "che2",
      cinema_name: "INOX Marina Mall",
      address: "OMR, Navalur",
      city: "Chennai",
      state: "Tamil Nadu",
      lat: 12.8456,
      lon: 80.2265,
      distance: 10.5,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "che3",
      cinema_name: "AGS Cinemas",
      address: "T Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      lat: 13.0418,
      lon: 80.2335,
      distance: 2.7,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "che4",
      cinema_name: "SPI Escape",
      address: "Express Avenue Mall",
      city: "Chennai",
      state: "Tamil Nadu",
      lat: 13.0604,
      lon: 80.2642,
      distance: 1.8,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ], hyderabad: [
    {
      cinema_id: "hyd1",
      cinema_name: "PVR Inorbit Mall",
      address: "Inorbit Mall, Hitech City",
      city: "Hyderabad",
      state: "Telangana",
      lat: 17.4348,
      lon: 78.3866,
      distance: 2.4,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "hyd2",
      cinema_name: "INOX GVK One",
      address: "GVK One Mall, Banjara Hills",
      city: "Hyderabad",
      state: "Telangana",
      lat: 17.4156,
      lon: 78.4483,
      distance: 3.8,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "hyd3",
      cinema_name: "AMB Cinemas",
      address: "Gachibowli",
      city: "Hyderabad",
      state: "Telangana",
      lat: 17.4422,
      lon: 78.3578,
      distance: 5.1,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "hyd4",
      cinema_name: "Cinépolis DSL",
      address: "Uppal",
      city: "Hyderabad",
      state: "Telangana",
      lat: 17.4056,
      lon: 78.5596,
      distance: 7.3,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  pune: [
    {
      cinema_id: "pun1",
      cinema_name: "PVR Pavilion Mall",
      address: "Senapati Bapat Road",
      city: "Pune",
      state: "Maharashtra",
      lat: 18.5314,
      lon: 73.8292,
      distance: 1.9,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "pun2",
      cinema_name: "INOX Bund Garden",
      address: "Bund Garden Road",
      city: "Pune",
      state: "Maharashtra",
      lat: 18.5362,
      lon: 73.8841,
      distance: 3.6,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "pun3",
      cinema_name: "City Pride Kothrud",
      address: "Kothrud",
      city: "Pune",
      state: "Maharashtra",
      lat: 18.5074,
      lon: 73.8077,
      distance: 5.4,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "pun4",
      cinema_name: "PVR Phoenix Marketcity",
      address: "Viman Nagar",
      city: "Pune",
      state: "Maharashtra",
      lat: 18.5626,
      lon: 73.9168,
      distance: 6.8,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  kolkata: [
    {
      cinema_id: "kol1",
      cinema_name: "PVR Mani Square",
      address: "Mani Square Mall",
      city: "Kolkata",
      state: "West Bengal",
      lat: 22.5726,
      lon: 88.3639,
      distance: 2.2,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "kol2",
      cinema_name: "INOX South City",
      address: "Prince Anwar Shah Road",
      city: "Kolkata",
      state: "West Bengal",
      lat: 22.5012,
      lon: 88.3619,
      distance: 4.6,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "kol3",
      cinema_name: "Cinépolis Acropolis",
      address: "Acropolis Mall",
      city: "Kolkata",
      state: "West Bengal",
      lat: 22.5145,
      lon: 88.4003,
      distance: 6.1,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "kol4",
      cinema_name: "PVR Diamond Plaza",
      address: "Jessore Road",
      city: "Kolkata",
      state: "West Bengal",
      lat: 22.6197,
      lon: 88.4120,
      distance: 8.3,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  ahmedabad: [
    {
      cinema_id: "amd1",
      cinema_name: "PVR Acropolis",
      address: "Thaltej",
      city: "Ahmedabad",
      state: "Gujarat",
      lat: 23.0457,
      lon: 72.5319,
      distance: 2.8,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "amd2",
      cinema_name: "INOX Himalaya Mall",
      address: "Drive In Road",
      city: "Ahmedabad",
      state: "Gujarat",
      lat: 23.0760,
      lon: 72.5268,
      distance: 4.5,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "amd3",
      cinema_name: "Cinépolis Alpha One",
      address: "Vastrapur",
      city: "Ahmedabad",
      state: "Gujarat",
      lat: 23.0396,
      lon: 72.5315,
      distance: 3.1,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "amd4",
      cinema_name: "PVR Motera",
      address: "Motera Stadium Road",
      city: "Ahmedabad",
      state: "Gujarat",
      lat: 23.0926,
      lon: 72.5970,
      distance: 7.2,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  jaipur: [
    {
      cinema_id: "jai1",
      cinema_name: "PVR GT Central",
      address: "Malviya Nagar",
      city: "Jaipur",
      state: "Rajasthan",
      lat: 26.8546,
      lon: 75.8243,
      distance: 2.1,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "jai2",
      cinema_name: "INOX Crystal Palm",
      address: "Bani Park",
      city: "Jaipur",
      state: "Rajasthan",
      lat: 26.9346,
      lon: 75.7936,
      distance: 3.9,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "jai3",
      cinema_name: "Cinépolis World Trade Park",
      address: "WTP Mall",
      city: "Jaipur",
      state: "Rajasthan",
      lat: 26.8530,
      lon: 75.8071,
      distance: 1.7,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "jai4",
      cinema_name: "PVR Vaishali",
      address: "Vaishali Nagar",
      city: "Jaipur",
      state: "Rajasthan",
      lat: 26.9124,
      lon: 75.7480,
      distance: 6.4,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ],

  kochi: [
    {
      cinema_id: "koc1",
      cinema_name: "PVR Lulu Mall",
      address: "Lulu Mall, Edappally",
      city: "Kochi",
      state: "Kerala",
      lat: 10.0261,
      lon: 76.3085,
      distance: 2.6,
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
      cinema_id: "koc2",
      cinema_name: "INOX Centre Square",
      address: "MG Road",
      city: "Kochi",
      state: "Kerala",
      lat: 9.9816,
      lon: 76.2999,
      distance: 3.8,
      image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4"
    },
    {
      cinema_id: "koc3",
      cinema_name: "Cinépolis Forum Mall",
      address: "Maradu",
      city: "Kochi",
      state: "Kerala",
      lat: 9.9399,
      lon: 76.3181,
      distance: 5.9,
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c"
    },
    {
      cinema_id: "koc4",
      cinema_name: "PVR Oberon Mall",
      address: "Edappally",
      city: "Kochi",
      state: "Kerala",
      lat: 10.0146,
      lon: 76.3073,
      distance: 4.2,
      image: "https://images.unsplash.com/photo-1507914372368-b2b085b925a1"
    }
  ]
};

export default theatersData;

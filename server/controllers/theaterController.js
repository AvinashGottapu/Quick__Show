import axios from "axios";

export const theatersNearby = async (req, res) => {
  try {
    const { lat, lon, city } = req.query;

    if ((!lat || !lon) && !city) {
      return res.status(400).json({ error: "Location (lat/lon) or city is required" });
    }

    let finalLat = lat;
    let finalLon = lon;

    // Geocode city if needed
    if (city) {
      const geoRes = await axios.get("https://nominatim.openstreetmap.org/search", {
        params: { q: city, format: "json", limit: 1 },
        headers: { "User-Agent": "quickshow-app" },
      });

      if (!geoRes.data.length) {
        return res.status(404).json({ error: "City not found" });
      }

      finalLat = geoRes.data[0].lat;
      finalLon = geoRes.data[0].lon;
      console.log(`Geocoded city "${city}" to lat: ${finalLat}, lon: ${finalLon}`);
    }

    // Use Nominatim to search cinemas (works on your network)
  const fLat = parseFloat(finalLat);
const fLon = parseFloat(finalLon);

const nominatimRes = await axios.get(
  "https://nominatim.openstreetmap.org/search",
  {
    params: {
      q: `cinema`,
      format: "json",
      limit: 20,
      addressdetails: 1,
      extratags: 1,
      viewbox: `${fLon - 0.15},${fLat + 0.15},${fLon + 0.15},${fLat - 0.15}`,
      bounded: 1,
    },
    headers: { "User-Agent": "quickshow-app" },
  }
);

    const elements = nominatimRes.data;

    if (!elements.length) {
      return res.status(404).json({ error: "No theaters found nearby" });
    }

    const theaters = elements.map((el) => {
      const elLat = parseFloat(el.lat);
      const elLon = parseFloat(el.lon);

      // Calculate distance in km
      const toRad = (v) => (v * Math.PI) / 180;
      const R = 6371;
      const dLat = toRad(elLat - parseFloat(finalLat));
      const dLon = toRad(elLon - parseFloat(finalLon));
      const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(parseFloat(finalLat))) *
        Math.cos(toRad(elLat)) *
        Math.sin(dLon / 2) ** 2;
      const distance = (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);

      return {
        cinema_id: String(el.place_id),
        cinema_name: el.display_name.split(",")[0],
        address: el.display_name || "Address not available",
        city: el.address?.city || el.address?.town || city || "Nearby",
        state: el.address?.state || "",
        distance,
        image: null,
        lat: elLat,
        lon: elLon,
        rating: "N/A",
        website: el.extratags?.website || null,
        phone: el.extratags?.phone || null,
      };
    });

    // Sort by distance
    theaters.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

    return res.json(theaters);

  } catch (err) {
    console.error("THEATER API ERROR:", err.response?.data || err.message);
    return res.status(500).json({
      error: "Failed to fetch theaters",
      details: err.response?.data || err.message,
    });
  }
};
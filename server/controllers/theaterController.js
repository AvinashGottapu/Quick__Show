import axios from 'axios';

export const theatersNearby = async (req, res) => {
  try {
    const { lat, lon, city } = req.query;

    if ((!lat || !lon) && !city) {
      return res.status(400).json({ error: 'Location (lat/lon) or City is required' });
    }

    const clientId = process.env.FOURSQUARE_CLIENT_ID;
    const clientSecret = process.env.FOURSQUARE_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      return res.status(500).json({ error: 'Server configuration error: Missing Foursquare Credentials' });
    }

    // Foursquare API v2
    const currentDate = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const limit = 20;

    const params = {
      client_id: clientId,
      client_secret: clientSecret,
      query: 'movie theater',
      limit: limit,
      v: currentDate,
      venuePhotos: 1
    };

    if (city) {
      params.near = city;
    } else {
      params.ll = `${lat},${lon}`;
    }

    const response = await axios.get('https://api.foursquare.com/v2/venues/explore', { params });

    const items = response.data.response.groups[0].items;

    const theaters = items.map(item => {
      const venue = item.venue;
      let imageUrl = null;

      // Construct image URL if available
      if (venue.photos && venue.photos.groups.length > 0 && venue.photos.groups[0].items.length > 0) {
        const photo = venue.photos.groups[0].items[0];
        // Foursquare photo URL format: prefix + size + suffix
        imageUrl = `${photo.prefix}original${photo.suffix}`;
      }

      return {
        cinema_id: venue.id,
        cinema_name: venue.name,
        address: venue.location.address,
        city: venue.location.city,
        state: venue.location.state,
        postcode: venue.location.postalCode,
        distance: (venue.location.distance / 1609.34).toFixed(1), // Convert meters to miles
        image: imageUrl,
        lat: venue.location.lat,
        lon: venue.location.lng,
        rating: venue.rating // Foursquare rating if available
      };
    });

    res.status(200).json({ cinemas: theaters });

  } catch (error) {
    console.error('FOURSQUARE API Error:', error.message, error.response?.data);
    res.status(500).json({
      error: 'Failed to fetch theater data',
      details: error.response?.data || error.message
    });
  }
};

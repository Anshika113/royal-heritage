from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import json
from datetime import date

app = FastAPI(title="The Royal Heritage Hotel API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ROOMS = [
    {
        "id": 1,
        "name": "Heritage Deluxe Room",
        "slug": "heritage-deluxe",
        "category": "deluxe",
        "price": 8500,
        "originalPrice": 12000,
        "size": 350,
        "maxGuests": 2,
        "bed": "King Bed",
        "view": "Garden View",
        "image": "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
        "images": [
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        ],
        "amenities": ["Wi-Fi", "AC", "Mini Bar", "Room Service", "Smart TV", "Safe"],
        "description": "Experience royal comfort in our Heritage Deluxe Room, adorned with traditional Rajasthani artwork and modern amenities. Wake up to serene garden views and enjoy the perfect blend of old-world charm and contemporary luxury.",
        "rating": 4.8,
        "reviews": 234,
    },
    {
        "id": 2,
        "name": "Royal Suite",
        "slug": "royal-suite",
        "category": "suite",
        "price": 18500,
        "originalPrice": 25000,
        "size": 650,
        "maxGuests": 3,
        "bed": "King Bed + Sofa Bed",
        "view": "Palace View",
        "image": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        "images": [
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
            "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
            "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
        ],
        "amenities": ["Wi-Fi", "AC", "Mini Bar", "Butler Service", "Jacuzzi", "Lounge", "Smart TV", "Safe", "Balcony"],
        "description": "Our Royal Suite is a testament to grandeur. Featuring a separate living area with hand-painted frescoes, a private balcony overlooking the palace grounds, and a luxurious marble bathroom with a jacuzzi.",
        "rating": 4.9,
        "reviews": 156,
    },
    {
        "id": 3,
        "name": "Maharaja Presidential Suite",
        "slug": "maharaja-presidential",
        "category": "presidential",
        "price": 35000,
        "originalPrice": 45000,
        "size": 1200,
        "maxGuests": 4,
        "bed": "King Bed + Twin Beds",
        "view": "Panoramic Lake View",
        "image": "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        "images": [
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
        ],
        "amenities": ["Wi-Fi", "AC", "Mini Bar", "Butler Service", "Private Pool", "Dining Room", "Jacuzzi", "Lounge", "Smart TV", "Safe", "Terrace"],
        "description": "Live like royalty in our Maharaja Presidential Suite. Spanning 1200 sq ft with a private terrace pool, personal butler service, and interiors inspired by the grand palaces of Rajasthan.",
        "rating": 5.0,
        "reviews": 89,
    },
    {
        "id": 4,
        "name": "Courtyard Room",
        "slug": "courtyard-room",
        "category": "standard",
        "price": 5500,
        "originalPrice": 7500,
        "size": 280,
        "maxGuests": 2,
        "bed": "Queen Bed",
        "view": "Courtyard View",
        "image": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
        "images": [
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
        ],
        "amenities": ["Wi-Fi", "AC", "Room Service", "Smart TV", "Safe"],
        "description": "Our Courtyard Room offers a peaceful retreat with views of our beautifully landscaped inner courtyard. Tastefully decorated with local textiles and wooden furnishings.",
        "rating": 4.6,
        "reviews": 312,
    },
    {
        "id": 5,
        "name": "Heritage Family Suite",
        "slug": "heritage-family",
        "category": "suite",
        "price": 15000,
        "originalPrice": 20000,
        "size": 550,
        "maxGuests": 4,
        "bed": "King Bed + Twin Beds",
        "view": "Pool View",
        "image": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
        "images": [
            "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
        ],
        "amenities": ["Wi-Fi", "AC", "Mini Bar", "Room Service", "Smart TV", "Safe", "Connecting Rooms", "Kids Kit"],
        "description": "Designed for families, this spacious suite features connecting rooms, child-friendly amenities, and a dedicated play area. Enjoy pool views while the little ones are entertained.",
        "rating": 4.7,
        "reviews": 198,
    },
    {
        "id": 6,
        "name": "Zenana Spa Suite",
        "slug": "zenana-spa",
        "category": "suite",
        "price": 22000,
        "originalPrice": 30000,
        "size": 750,
        "maxGuests": 2,
        "bed": "King Bed",
        "view": "Mountain View",
        "image": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
        "images": [
            "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
            "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
        ],
        "amenities": ["Wi-Fi", "AC", "Mini Bar", "In-room Spa", "Steam Room", "Jacuzzi", "Butler Service", "Smart TV", "Yoga Mat", "Terrace"],
        "description": "A wellness sanctuary with an in-room spa treatment area, private steam room, and mountain views. Perfect for those seeking rejuvenation and tranquility.",
        "rating": 4.9,
        "reviews": 127,
    },
]

DINING = [
    {
        "id": 1,
        "name": "Sheesh Mahal",
        "cuisine": "Royal Indian",
        "description": "Fine dining celebrating the rich culinary heritage of India. From slow-cooked Laal Maas to delicate Dum Biryani, every dish is a masterpiece.",
        "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        "timing": "7:00 PM - 11:00 PM",
        "highlight": "Live Ghazal performances every weekend",
    },
    {
        "id": 2,
        "name": "Spice Route",
        "cuisine": "Pan-Asian",
        "description": "A journey through the spice trails of Asia. From Thai curries to Japanese robatayaki, experience flavors from across the continent.",
        "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        "timing": "12:30 PM - 3:00 PM, 7:00 PM - 11:00 PM",
        "highlight": "Teppanyaki live counter",
    },
    {
        "id": 3,
        "name": "The Verandah",
        "cuisine": "Continental & Indian Breakfast",
        "description": "Start your morning with panoramic views and a lavish breakfast spread featuring both Indian and international cuisines.",
        "image": "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=800&q=80",
        "timing": "6:30 AM - 10:30 AM",
        "highlight": "Live dosa & omelette station",
    },
    {
        "id": 4,
        "name": "Amber Lounge",
        "cuisine": "Bar & Lounge",
        "description": "Craft cocktails inspired by Indian botanicals, paired with gourmet bar bites. The perfect spot for a sundowner.",
        "image": "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
        "timing": "5:00 PM - 1:00 AM",
        "highlight": "Signature cocktail: Marigold Martini",
    },
]

GALLERY = [
    {"id": 1, "url": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", "category": "exterior", "title": "Hotel Facade"},
    {"id": 2, "url": "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80", "category": "exterior", "title": "Poolside"},
    {"id": 3, "url": "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80", "category": "rooms", "title": "Deluxe Room"},
    {"id": 4, "url": "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", "category": "rooms", "title": "Royal Suite"},
    {"id": 5, "url": "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80", "category": "pool", "title": "Infinity Pool"},
    {"id": 6, "url": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", "category": "dining", "title": "Sheesh Mahal"},
    {"id": 7, "url": "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80", "category": "spa", "title": "Spa Treatment"},
    {"id": 8, "url": "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80", "category": "spa", "title": "Wellness Center"},
    {"id": 9, "url": "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80", "category": "events", "title": "Wedding Venue"},
    {"id": 10, "url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", "category": "dining", "title": "Fine Dining"},
    {"id": 11, "url": "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80", "category": "rooms", "title": "Family Suite"},
    {"id": 12, "url": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", "category": "exterior", "title": "Hotel Gardens"},
]

TESTIMONIALS = [
    {"id": 1, "name": "Priya Sharma", "location": "Mumbai", "rating": 5, "text": "An absolutely magical experience! The Heritage Suite took our anniversary celebration to another level. The staff anticipated our every need.", "date": "2026-07-15"},
    {"id": 2, "name": "Rajesh & Meena Patel", "location": "Ahmedabad", "rating": 5, "text": "We hosted our daughter's wedding here and it was nothing short of a fairytale. The Sheesh Mahal dinner was extraordinary.", "date": "2026-06-28"},
    {"id": 3, "name": "Arjun Reddy", "location": "Hyderabad", "rating": 5, "text": "The Zenana Spa Suite is a hidden gem. The in-room spa treatments and mountain views made this the most relaxing weekend of my life.", "date": "2026-08-02"},
    {"id": 4, "name": "Sneha Kapoor", "location": "Delhi", "rating": 4, "text": "Beautiful property with incredible attention to detail. The Spice Route restaurant alone is worth the trip. Will definitely return.", "date": "2026-07-20"},
    {"id": 5, "name": "Vikram Singh", "location": "Jaipur", "rating": 5, "text": "As a Jaipur local, I've seen many heritage hotels, but The Royal Heritage stands apart. The fusion of tradition and modern luxury is flawless.", "date": "2026-08-10"},
]

OFFERS = [
    {"id": 1, "title": "Monsoon Magic", "discount": "30%", "description": "Embrace the rains with our special monsoon package. Includes breakfast, spa credit, and candlelight dinner.", "validTill": "2026-09-30", "code": "MONSOON30", "image": "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&q=80"},
    {"id": 2, "title": "Royal Weekend", "discount": "25%", "description": "Make your weekends royal. Book 2 nights and get 25% off with complimentary heritage walk.", "validTill": "2026-12-31", "code": "ROYAL25", "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"},
    {"id": 3, "title": "Early Bird", "discount": "20%", "description": "Plan ahead and save. Book 30 days in advance and enjoy 20% off on all room categories.", "validTill": "2026-12-31", "code": "EARLY20", "image": "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"},
    {"id": 4, "title": "Honeymoon Bliss", "discount": "35%", "description": "Begin your forever in style. Suite upgrade, flower decoration, couple spa, and romantic dinner included.", "validTill": "2026-12-31", "code": "HONEY35", "image": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80"},
]

AMENITIES = [
    {"icon": "pool", "name": "Infinity Pool", "description": "Temperature-controlled infinity pool with panoramic views"},
    {"icon": "spa", "name": "Ananda Spa", "description": "Ayurvedic treatments, aromatherapy, and wellness programs"},
    {"icon": "restaurant", "name": "4 Restaurants", "description": "From royal Indian to Pan-Asian and continental cuisines"},
    {"icon": "gym", "name": "Fitness Center", "description": "State-of-the-art equipment with personal trainers"},
    {"icon": "wifi", "name": "High-Speed Wi-Fi", "description": "Complimentary throughout the property"},
    {"icon": "parking", "name": "Valet Parking", "description": "Complimentary valet parking for all guests"},
    {"icon": "concierge", "name": "24/7 Concierge", "description": "Personal concierge for tours, transfers, and more"},
    {"icon": "events", "name": "Event Spaces", "description": "Grand ballroom and intimate venues for every occasion"},
]


@app.get("/api/rooms")
def get_rooms(category: Optional[str] = None):
    if category and category != "all":
        return [r for r in ROOMS if r["category"] == category]
    return ROOMS


@app.get("/api/rooms/{room_id}")
def get_room(room_id: int):
    for r in ROOMS:
        if r["id"] == room_id:
            return r
    return {"error": "Room not found"}


@app.get("/api/dining")
def get_dining():
    return DINING


@app.get("/api/gallery")
def get_gallery(category: Optional[str] = None):
    if category and category != "all":
        return [g for g in GALLERY if g["category"] == category]
    return GALLERY


@app.get("/api/testimonials")
def get_testimonials():
    return TESTIMONIALS


@app.get("/api/offers")
def get_offers():
    return OFFERS


@app.get("/api/amenities")
def get_amenities():
    return AMENITIES


class BookingRequest(BaseModel):
    name: str
    email: str
    phone: str
    checkIn: str
    checkOut: str
    roomId: int
    guests: int
    specialRequests: Optional[str] = ""


@app.post("/api/booking")
def create_booking(booking: BookingRequest):
    room = next((r for r in ROOMS if r["id"] == booking.roomId), None)
    if not room:
        return {"success": False, "message": "Room not found"}
    return {
        "success": True,
        "message": "Booking confirmed!",
        "booking": {
            "confirmationId": f"RH-2026-{booking.roomId:03d}-{hash(booking.email) % 10000:04d}",
            "room": room["name"],
            "checkIn": booking.checkIn,
            "checkOut": booking.checkOut,
            "guests": booking.guests,
            "totalAmount": room["price"],
        },
    }


class ContactRequest(BaseModel):
    name: str
    email: str
    phone: str
    subject: str
    message: str


@app.post("/api/contact")
def contact(req: ContactRequest):
    return {"success": True, "message": "Thank you for reaching out! We'll get back to you within 24 hours."}


class NewsletterRequest(BaseModel):
    email: str


@app.post("/api/newsletter")
def newsletter(req: NewsletterRequest):
    return {"success": True, "message": "Welcome! You'll receive our exclusive offers and updates."}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

export const shop = {
  name: "Vic City Barbers",
  tagline: "Johnson Street's Finest Cuts Since Day One",
  address: "920 Johnson St, Victoria, BC V8V 3N5",
  phone: "(778) 432-2099",
  phoneHref: "+17784322099",
  rating: 4.8,
  reviewCount: 135,
  hours: [
    { day: "Monday", time: "10:00 AM – 5:00 PM" },
    { day: "Tuesday", time: "10:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 5:00 PM" },
    { day: "Thursday", time: "10:00 AM – 6:00 PM" },
    { day: "Friday", time: "10:00 AM – 6:00 PM" },
    { day: "Saturday", time: "9:00 AM – 5:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  mapsUrl:
    "https://www.google.com/maps/place/Vic+City+Barbers/@48.4264628,-123.3579813,3a,75y,355.8h,88.39t/data=!3m7!1e1!3m5!1sJXOF7uDAQ3-yILsD4WfGXQ!2e0!7i16384!8i8192!4m6!3m5!1s0x548f748f50b874a3:0xf0163d0a648a3a8d!8m2!3d48.4267673!4d-123.3580096",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Vic+City+Barbers,920+Johnson+St,Victoria,BC&z=17&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Vic+City+Barbers,920+Johnson+St,Victoria,BC",
};

export const services = [
  { name: "Classic Haircut", price: "$35", desc: "Precision scissor or clipper cut, finished with a hot towel." },
  { name: "Skin Fade", price: "$40", desc: "Razor-sharp fades blended seamlessly, any style." },
  { name: "Beard Trim & Line-up", price: "$20", desc: "Sharp lines, clean edges, straight razor finish." },
  { name: "Cut + Beard Combo", price: "$50", desc: "Full haircut paired with a beard sculpt & hot towel shave." },
  { name: "Hot Towel Shave", price: "$30", desc: "Old-school straight razor shave with steaming hot towels." },
  { name: "Kids Cut", price: "$25", desc: "Patient, fast, and fresh cuts for the little homies." },
];

export const galleryImages = [
  { src: "https://streetviewpixels-pa.googleapis.com/v1/thumbnail?cb_client=maps_sv.tactile&w=1200&h=800&pitch=1.60582&panoid=JXOF7uDAQ3-yILsD4WfGXQ&yaw=355.799", alt: "Vic City Barbers storefront on Johnson Street" },
  { src: "https://cdn10.localdatacdn.com/bc/victoria/5799855/original/6CbZrgGcZS.jpg", alt: "Vic City Barbers photo" },
  { src: "https://cdn8.localdatacdn.com/bc/victoria/5799855/original/k7h04oyZTi.jpg", alt: "Vic City Barbers photo" },
  { src: "https://cdn8.localdatacdn.com/bc/victoria/5799855/original/spyfNIyGM0.jpg", alt: "Vic City Barbers photo" },
  { src: "https://cdn3.localdatacdn.com/bc/victoria/5799855/original/ikLWv8FFPx.jpg", alt: "Vic City Barbers photo" },
];

export const reviews = [
  {
    name: "Jordan T.",
    rating: 5,
    time: "2 weeks ago",
    text: "Best fade I've gotten in Victoria, hands down. The shop has serious character — green walls, local art, and the playlist always goes hard. Booking was easy too.",
  },
  {
    name: "Aisha K.",
    rating: 5,
    time: "1 month ago",
    text: "Walked in not knowing anyone and left a regular. Clean lines, great conversation, and they actually listen to what you want. 920 Johnson St is the spot.",
  },
  {
    name: "Devon R.",
    rating: 5,
    time: "1 month ago",
    text: "Hot towel shave here is unreal. Old school barbershop vibe mixed with current Vic hip hop blasting in the background. Highly recommend.",
  },
  {
    name: "Marco P.",
    rating: 4,
    time: "2 months ago",
    text: "Super solid cut, great prices for downtown Victoria. Can get busy on Saturdays so book ahead.",
  },
];

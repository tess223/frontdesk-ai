import type { Property, Conversation, CleaningTask } from './types'

export const properties: Property[] = [
 {
  id: 1,
  name: 'Oceanview Retreat',
  short: 'Oceanview Retreat',
  location: 'Malibu, CA',
  rate: 340,
  minRate: 280,
  occupancy: 92,
  status: 'Occupied',
  cleaning: 'Due today',
  nextCheckIn: 'Nov 20, 3:00 PM',
  nextCheckOut: 'Nov 23, 11:00 AM',
  guests: 4,
  beds: 2,
  baths: 2,
  image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
  description: 'Breathtaking oceanfront retreat featuring floor-to-ceiling glass windows, wraparound deck, and private beach access.',
  amenities: ['High-speed Wi-Fi', 'Ocean view', 'Private beach', 'Hot tub', 'Fire pit', 'Free parking', 'Kitchen', 'Washer/Dryer'],
  wifi: 'Oceanview_Guest',
  wifiPassword: 'malibuparadise2026',
  parking: 'Two designated spaces in the private driveway on the left side.',
  checkIn: 'Smart lock code will be sent via SMS at 2:00 PM on arrival day.',
  lock: 'Keypad Lock #4892 (Press checkmark to unlock)',
  rules: 'No smoking, no parties or events, quiet hours after 10 PM.',
  cleaningInstructions: 'Full linen turnover, sanitize kitchen and hot tub controls, replenish guest toiletries.'
 },
 {
  id: 2,
  name: 'San Diego Coastal Loft',
  short: 'Coastal Loft',
  location: 'San Diego, CA',
  rate: 220,
  minRate: 180,
  occupancy: 84,
  status: 'Occupied',
  cleaning: 'Due today',
  nextCheckIn: 'Nov 20, 3:00 PM',
  nextCheckOut: 'Nov 23, 11:00 AM',
  guests: 2,
  beds: 1,
  baths: 1,
  image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
  description: 'Bright and airy loft in the heart of downtown with industrial finishes, balcony, and rooftop pool access.',
  amenities: ['Fast Wi-Fi', 'Rooftop Pool', 'Balcony', 'Air conditioning', 'Dedicated workspace', 'Coffee maker'],
  wifi: 'Loft_5G',
  wifiPassword: 'sandiegoliving',
  parking: 'Use underground parking spot #14. Remote fob is on the kitchen counter.',
  checkIn: 'Lockbox located to the right of the main lobby entrance. Code: 7391.',
  lock: 'Smart Lock #1402',
  rules: 'Please return parking fob upon checkout. No pets allowed.',
  cleaningInstructions: 'Check balcony glass, replace bathroom towels, run dishwasher.'
 },
 {
  id: 3,
  name: 'Desert House',
  short: 'Desert House',
  location: 'Palm Springs, CA',
  rate: 410,
  minRate: 320,
  occupancy: 78,
  status: 'Available',
  cleaning: 'Ready',
  nextCheckIn: 'Nov 22, 3:00 PM',
  nextCheckOut: 'Nov 25, 11:00 AM',
  guests: 6,
  beds: 3,
  baths: 2,
  image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  description: 'Mid-century modern architectural masterpiece with private saltwater pool, fire lounge, and mountain views.',
  amenities: ['Private Pool', 'Mountain Views', 'Fire Pit', 'BBQ Grill', 'Fast Wi-Fi', 'EV Charger', 'Pet Friendly'],
  wifi: 'DesertOasis',
  wifiPassword: 'palmspringssun',
  parking: 'Covered carport on the right side of the main entrance (space for 2 vehicles).',
  checkIn: 'Self check-in via August smart lock on front door.',
  lock: 'Smart Lock Code sent via app',
  rules: 'Pool gate must remain latched at all times when children are present.',
  cleaningInstructions: 'Pool patio sweep, outdoor furniture wipe down, full interior sanitization.'
 },
 {
  id: 4,
  name: 'Stargazer Cabin',
  short: 'Stargazer Cabin',
  location: 'Big Bear Lake, CA',
  rate: 295,
  minRate: 240,
  occupancy: 88,
  status: 'Occupied',
  cleaning: 'Ready',
  nextCheckIn: 'Nov 23, 3:00 PM',
  nextCheckOut: 'Nov 26, 11:00 AM',
  guests: 5,
  beds: 3,
  baths: 2,
  image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
  description: 'Cozy timber frame cabin nestled among pines with wood-burning fireplace, hot tub, and stargazing deck.',
  amenities: ['Wood Fireplace', 'Hot Tub', 'Mountain Views', 'Fast Wi-Fi', 'Board Games', 'Kitchen'],
  wifi: 'StargazerCabin',
  wifiPassword: 'pineeorest',
  parking: 'Circular driveway with space for up to 3 vehicles. Snow chains required in winter.',
  checkIn: 'Keypad on front timber door.',
  lock: 'Keypad #1984',
  rules: 'No open fires outside designated fire pit. Extinguish fireplace before sleeping.',
  cleaningInstructions: 'Clean wood stove ash, hot tub chemical balance check, deep vacuum timber floors.'
 },
 {
  id: 5,
  name: 'Vineyard Cottage',
  short: 'Vineyard Cottage',
  location: 'Napa Valley, CA',
  rate: 480,
  minRate: 390,
  occupancy: 95,
  status: 'Occupied',
  cleaning: 'Due today',
  nextCheckIn: 'Nov 24, 3:00 PM',
  nextCheckOut: 'Nov 27, 11:00 AM',
  guests: 2,
  beds: 1,
  baths: 1,
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
  description: 'Romantic vineyard estate cottage surrounded by rolling grapevines, private patio, and wine-tasting pergola.',
  amenities: ['Vineyard View', 'Wine Fridge', 'King Bed', 'Patio', 'Fast Wi-Fi', 'Nespresso Machine'],
  wifi: 'NapaCottage',
  wifiPassword: 'winetasting',
  parking: 'Gravel parking area directly in front of the cottage entrance.',
  checkIn: 'Smart lock pad on side entrance door.',
  lock: 'Schlage Encode #5521',
  rules: 'Quiet hours after 9 PM. Please do not pick grapes from commercial rows without permission.',
  cleaningInstructions: 'Wine glass polish, hardwood surface treatment, luxury linen replacement.'
 }
]

export const conversations: Conversation[] = [
 {
  id: 1,
  propertyId: 1,
  guest: 'Sophia Turner',
  avatar: 'ST',
  unread: true,
  aiHandled: true,
  escalated: false,
  resolved: false,
  messages: [
   { id: 1, from: 'guest', text: "What is the Wi-Fi network and password?", time: 'Just now' },
   { id: 2, from: 'ai', text: "The Wi-Fi network at Oceanview Retreat is \"Oceanview_Guest\" and the password is \"malibuparadise2026\". Enjoy browsing!", time: 'Just now' }
  ]
 },
 {
  id: 2,
  propertyId: 2,
  guest: 'Daniel Kim',
  avatar: 'DK',
  unread: true,
  aiHandled: true,
  escalated: false,
  resolved: false,
  messages: [
   { id: 1, from: 'guest', text: "Where should we park when we arrive this afternoon?", time: '9:18 AM' },
   { id: 2, from: 'ai', text: "You can use the underground parking spot #14. Remote fob is on the kitchen counter.", time: 'Just now' }
  ]
 },
 {
  id: 3,
  propertyId: 2,
  guest: 'Ava Martínez',
  avatar: 'AM',
  unread: true,
  escalated: true,
  resolved: false,
  messages: [
   { id: 1, from: 'guest', text: "Could we get a refund? The construction next door is very loud today and ruining our trip.", time: 'Yesterday' }
  ]
 },
 {
  id: 4,
  propertyId: 4,
  guest: 'Noah Williams',
  avatar: 'NW',
  unread: false,
  aiHandled: true,
  escalated: false,
  resolved: true,
  messages: [
   { id: 1, from: 'guest', text: "How do I use the smart lock?", time: 'Yesterday' },
   { id: 2, from: 'ai', text: "Hi Noah! For the smart lock at Stargazer Cabin, simply enter the 4-digit code provided in your check-in instructions on the keypad and press the checkmark button.", time: 'Yesterday' }
  ]
 },
 {
  id: 5,
  propertyId: 5,
  guest: 'Olivia Chen',
  avatar: 'OC',
  unread: false,
  aiHandled: true,
  escalated: false,
  resolved: true,
  messages: [
   { id: 1, from: 'guest', text: "Can we request a late checkout on Sunday?", time: 'Mon' },
   { id: 2, from: 'ai', text: "I can offer a noon checkout at no extra charge. I hope that helps!", time: 'Mon' }
  ]
 },
 {
  id: 6,
  propertyId: 1,
  guest: 'Ethan Brooks',
  avatar: 'EB',
  unread: false,
  aiHandled: true,
  escalated: false,
  resolved: true,
  messages: [
   { id: 1, from: 'guest', text: "What time is check-in?", time: 'Sun' },
   { id: 2, from: 'ai', text: "Self check-in begins at 3:00 PM. Your unique access code will arrive that morning.", time: 'Sun' }
  ]
 }
]

export const tasks: CleaningTask[] = [
 {
  id: 1,
  propertyId: 2,
  cleaner: 'Maya Chen',
  checkout: 'Daniel Kim · 11:00 AM Checkout',
  deadline: 'Today, 2:30 PM',
  instructions: 'Check balcony glass, replace bathroom towels, run dishwasher.',
  status: 'Overdue',
  escalated: true,
  unread: true,
  autoMessageSent: "Hi Maya, cleaning for San Diego Coastal Loft was due by Today, 2:30 PM and is now overdue. What's going on with the delay?",
  smsThread: [
   { id: 101, from: 'ai', text: "Hi Maya, turnover for San Diego Coastal Loft is due by Today, 2:30 PM. Door code: Smart Lock #1402. Please reply when you arrive at the property.", time: '11:00 AM' },
   { id: 102, from: 'ai', text: "Hi Maya, cleaning for San Diego Coastal Loft was due by Today, 2:30 PM and is now overdue. What's going on with the delay?", time: 'Just now' }
  ]
 },
 {
  id: 2,
  propertyId: 1,
  cleaner: 'Elena Ruiz',
  checkout: 'Sophia Turner Stay Prep',
  deadline: 'Nov 23, 3:00 PM',
  instructions: 'Full linen turnover, sanitize kitchen and hot tub controls, replenish guest toiletries.',
  status: 'In Progress',
  escalated: false,
  unread: false,
  autoMessageSent: "Hi Elena, turnover for Oceanview Retreat is due by Nov 23, 3:00 PM. Door code: Keypad Lock #4892. Please reply when you arrive at the property.",
  smsThread: [
   { id: 201, from: 'ai', text: "Hi Elena, turnover for Oceanview Retreat is due by Nov 23, 3:00 PM. Door code: Keypad Lock #4892. Please reply when you arrive at the property.", time: '11:00 AM' },
   { id: 202, from: 'cleaner', text: "I'm at the property and starting now.", time: '11:15 AM' },
   { id: 203, from: 'ai', text: "Thanks for the update! Marked as In Progress for Oceanview Retreat.", time: '11:16 AM' }
  ]
 },
 {
  id: 3,
  propertyId: 4,
  cleaner: 'Marcus Lee',
  checkout: 'Upcoming Turnover',
  deadline: 'Nov 26, 4:00 PM',
  instructions: 'Clean wood stove ash, hot tub chemical balance check, deep vacuum timber floors.',
  status: 'Pending',
  escalated: false,
  unread: false,
  autoMessageSent: "Hi Marcus, turnover for Stargazer Cabin is due by Nov 26, 4:00 PM. Door code: Keypad #1984. Please reply when you arrive at the property.",
  smsThread: [
   { id: 301, from: 'ai', text: "Hi Marcus, turnover for Stargazer Cabin is due by Nov 26, 4:00 PM. Door code: Keypad #1984. Please reply when you arrive at the property.", time: 'Yesterday' }
  ]
 },
 {
  id: 4,
  propertyId: 3,
  cleaner: 'Maya Chen',
  checkout: 'Previous Turnover',
  deadline: 'Nov 22, 3:00 PM',
  instructions: 'Pool patio sweep, outdoor furniture wipe down, full interior sanitization.',
  status: 'Completed',
  escalated: false,
  unread: false,
  smsThread: [
   { id: 401, from: 'ai', text: "Hi Maya, turnover for Desert House is due by Nov 22, 3:00 PM.", time: 'Nov 22' },
   { id: 402, from: 'cleaner', text: "All done and polished up!", time: 'Nov 22, 2:10 PM' }
  ]
 },
 {
  id: 5,
  propertyId: 4,
  cleaner: 'Elena Ruiz',
  checkout: 'Previous Turnover',
  deadline: 'Nov 21, 4:00 PM',
  instructions: 'Deep vacuum timber floors, fresh linens.',
  status: 'Completed',
  escalated: false,
  unread: false,
  smsThread: [
   { id: 501, from: 'ai', text: "Hi Elena, turnover for Stargazer Cabin is due by Nov 21, 4:00 PM.", time: 'Nov 21' },
   { id: 502, from: 'cleaner', text: "Completed all checklist items.", time: 'Nov 21, 3:30 PM' }
  ]
 },
 {
  id: 6,
  propertyId: 1,
  cleaner: 'Marcus Lee',
  checkout: 'Upcoming Turnover',
  deadline: 'Nov 28, 2:30 PM',
  instructions: 'Full turnover and sanitization.',
  status: 'Pending',
  escalated: false,
  unread: false,
  smsThread: [
   { id: 601, from: 'ai', text: "Hi Marcus, turnover for Oceanview Retreat is due by Nov 28, 2:30 PM.", time: 'Nov 21' }
  ]
 },
 {
  id: 7,
  propertyId: 2,
  cleaner: 'Elena Ruiz',
  checkout: 'Previous Turnover',
  deadline: 'Nov 18, 3:00 PM',
  instructions: 'Standard loft turnover.',
  status: 'Completed',
  escalated: false,
  unread: false,
  smsThread: [
   { id: 701, from: 'ai', text: "Hi Elena, turnover for San Diego Coastal Loft is due by Nov 18, 3:00 PM.", time: 'Nov 18' }
  ]
 }
]
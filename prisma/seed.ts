import { PrismaClient, Category, Role, EventStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  console.log("Starting DB seeding....\n");
  console.log("Cleaning exisitng data...");
  await prisma.notification.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.match.deleteMany();
  await prisma.review.deleteMany();
  await prisma.ticket.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.ticketTier.deleteMany();
  await prisma.event.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();
  console.log("✅ Cleaned\n");
  //hash password
  const hashedPassword = await bcrypt.hash('password123',10)
  const user1 = await prisma.user.create({
    data: {
      email: 'john@example.com',
      username: 'johndoe',
      name: 'John Doe',
      password: hashedPassword,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      bio: 'Music lover and tech enthusiast. Always looking for the next great event!',
      location: 'Mumbai, India',
      role: Role.USER,
      interests: ['Music', 'Tech', 'Networking', 'Food'],
    },
  })
  const user2 = await prisma.user.create({
    data: {
      email: 'alice@example.com',
      username: 'alicewonder',
      name: 'Alice Wonder',
      password: hashedPassword,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
      bio: 'Foodie and arts enthusiast',
      location: 'Delhi, India',
      role: Role.USER,
      interests: ['Food', 'Arts', 'Music'],
    },
  })
  const organizer1 = await prisma.user.create({
    data: {
      email: 'sarah@eventpro.com',
      username: 'sarahevents',
      name: 'Sarah Johnson',
      password: hashedPassword,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      bio: 'Professional event organizer with 10+ years experience. Passionate about creating unforgettable experiences.',
      location: 'Bangalore, India',
      role: Role.ORGANIZER,
      interests: ['Music', 'Arts', 'Networking'],
    },
  })
  const admin1 = await prisma.user.create({
    data: {
      email: 'admin@eventconnect.com',
      username: 'admin',
      name: 'Admin User',
      password: hashedPassword,
      role: Role.ADMIN,
    },
  })
  console.log('✅ Created 4 users\n')
  // Create Events
  console.log('🎉 Creating events...')
  const event1 = await prisma.event.create({
    data: {
      title: 'Summer Music Festival 2025',
      slug: 'summer-music-festival-2025',
      description: `🎵 Join us for the biggest music festival of the summer!
Experience an unforgettable weekend with:
• 30+ world-class artists across 5 stages
• International and local headliners
• Food trucks from around the world
• Art installations and interactive experiences
• Camping options available
**Lineup Highlights:**
- DJ Martin Garrix (Main Stage)
- Coldplay (Saturday Headliner)
- Local indie bands
- Electronic music showcase
- Acoustic sunset sessions
**What to Bring:**
✓ Valid ID
✓ Sunscreen & comfortable shoes
✓ Reusable water bottle
✓ Good vibes!
Don't miss the event of the year! Early bird tickets selling fast! 🎸`,
      category: Category.MUSIC,
      coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80',
      venue: 'Mumbai Festival Grounds',
      address: 'Bandra Kurla Complex, Bandra East',
      city: 'Mumbai',
      country: 'India',
      startDate: new Date('2025-06-15T16:00:00'),
      endDate: new Date('2025-06-17T23:00:00'),
      status: EventStatus.PUBLISHED,
      organizerId: organizer1.id,
      ticketTiers: {
        create: [
          {
            name: 'VIP Weekend Pass',
            description: 'Full weekend access with exclusive perks',
            price: 8999,
            quantity: 100,
            sold: 23,
            benefits: [
              'Access to all 3 days',
              'VIP lounge with AC',
              'Front row pit access',
              'Meet & greet with 2 artists',
              'Free food and premium drinks',
              'Exclusive merchandise pack',
              'Private parking',
            ],
          },
          {
            name: 'General Weekend Pass',
            description: 'Full festival access for all 3 days',
            price: 3999,
            quantity: 500,
            sold: 234,
            benefits: [
              'Access to all 3 days',
              'All stages access',
              'Festival merchandise discount',
              'Access to food court',
            ],
          },
          {
            name: 'Day Pass',
            description: 'Single day entry',
            price: 1499,
            quantity: 1000,
            sold: 456,
            benefits: [
              'Full day access',
              'All stages access',
              'Food court access',
            ],
          },
          {
            name: 'Early Bird Special',
            description: 'Limited time offer - SOLD OUT!',
            price: 2999,
            quantity: 200,
            sold: 200,
            benefits: [
              'Weekend access',
              'Special early bird swag',
              'Priority entry',
            ],
          },
        ],
      },
    },
  })
  const event2 = await prisma.event.create({
    data: {
      title: 'AI & Future Tech Conference 2025',
      slug: 'ai-future-tech-conference-2025',
      description: `🚀 The Premier Technology Conference of the Year!
Dive deep into the future of AI, Machine Learning, and emerging technologies.
**What You'll Learn:**
• Latest AI/ML frameworks and tools
• Real-world AI implementation case studies
• Ethics in AI development
• Building scalable ML systems
• Future of work with AI
**Featured Speakers:**
- Dr. Priya Sharma (Google AI)
- Tech startup founders
- Industry leaders from Microsoft, Amazon
- Government policy makers
**Event Format:**
📍 2 days of intensive learning
🎤 20+ expert speakers
💻 Hands-on workshops
🤝 Networking sessions
🎁 Swag and certificates
Perfect for developers, data scientists, entrepreneurs, and tech enthusiasts!`,
      category: Category.TECH,
      coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80',
      venue: 'Bangalore International Convention Centre',
      address: 'BIEC, Tumkur Road, Nagasandra',
      city: 'Bangalore',
      country: 'India',
      startDate: new Date('2025-07-20T09:00:00'),
      endDate: new Date('2025-07-21T18:00:00'),
      status: EventStatus.PUBLISHED,
      organizerId: organizer1.id,
      ticketTiers: {
        create: [
          {
            name: 'All-Access Premium',
            description: 'Full conference + workshops + VIP networking',
            price: 12000,
            quantity: 150,
            sold: 67,
            benefits: [
              'All keynotes and sessions',
              'All workshops (limited seats)',
              'VIP networking dinner',
              'Conference materials',
              'Lunch both days',
              'Certificate of completion',
              '1-year access to recordings',
            ],
          },
          {
            name: 'Conference Pass',
            description: 'Access to all talks and exhibitions',
            price: 6000,
            quantity: 300,
            sold: 145,
            benefits: [
              'All keynotes and sessions',
              'Exhibition hall access',
              'Lunch both days',
              'Certificate',
              '6-month recording access',
            ],
          },
          {
            name: 'Student Pass',
            description: 'Special pricing for students',
            price: 2500,
            quantity: 100,
            sold: 78,
            benefits: [
              'All sessions',
              'Student networking',
              'Digital materials',
              'Valid student ID required',
            ],
          },
        ],
      },
    },
  })
  const event3 = await prisma.event.create({
    data: {
      title: 'Gourmet Food & Wine Festival',
      slug: 'gourmet-food-wine-festival',
      description: `🍷 An Exquisite Evening of Fine Dining
Indulge in a culinary journey featuring:
**The Experience:**
• 7-course gourmet tasting menu
• Wine pairing with each course
• Live cooking demonstrations
• Meet Michelin-starred chefs
• Live jazz music
**Featured Chefs:**
- Chef Vikas Khanna
- Chef Ranveer Brar
- International guest chefs
**Wine Selection:**
Curated by certified sommeliers featuring wines from:
- France • Italy • Spain • Napa Valley • Australia
**Dress Code:** Smart Casual / Semi-Formal
Limited seats available - Book your table now!`,
      category: Category.FOOD,
      coverImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
      venue: 'The Taj Palace Hotel',
      address: 'Sardar Patel Marg, Diplomatic Enclave',
      city: 'New Delhi',
      country: 'India',
      startDate: new Date('2025-05-10T19:00:00'),
      endDate: new Date('2025-05-10T23:30:00'),
      status: EventStatus.PUBLISHED,
      organizerId: organizer1.id,
      ticketTiers: {
        create: [
          {
            name: 'Premium Table for 2',
            description: 'Best seating with sommelier service',
            price: 15000,
            quantity: 15,
            sold: 9,
            benefits: [
              'Priority seating',
              'Personal sommelier',
              'Extended wine selection',
              'Chef meet & greet',
              'Complimentary valet parking',
              'Signed chef recipe book',
            ],
          },
          {
            name: 'Standard Table for 2',
            description: 'Full experience',
            price: 9000,
            quantity: 40,
            sold: 28,
            benefits: [
              'Table for two',
              '7-course menu',
              'Wine pairings',
              'Live music',
              'Valet parking',
            ],
          },
        ],
      },
    },
  })
  const event4 = await prisma.event.create({
    data: {
      title: 'Startup Founders Networking Night',
      slug: 'startup-founders-networking-night',
      description: `🚀 Connect. Collaborate. Create.
An exclusive evening for the startup ecosystem!
**Who Should Attend:**
✓ Startup founders (all stages)
✓ Angel investors & VCs
✓ Tech professionals seeking co-founders
✓ Service providers (legal, marketing, tech)
**What to Expect:**
• Structured networking sessions
• 1-minute pitch opportunities
• Investor matchmaking
• Panel: "Lessons from Failed Startups"
• Casual drinks & networking
**Past Attendees Have:**
- Found co-founders
- Raised seed funding
- Discovered first customers
- Built partnerships
**Format:**
6:00 PM - Registration & welcome drinks
6:30 PM - Structured networking
7:30 PM - Panel discussion
8:30 PM - Open networking
9:00 PM - Close
Bring business cards and your pitch!`,
      category: Category.NETWORKING,
      coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80',
      venue: '91Springboard Coworking',
      address: 'Sector 44, Golf Course Road',
      city: 'Gurgaon',
      country: 'India',
      startDate: new Date('2025-05-25T18:00:00'),
      endDate: new Date('2025-05-25T21:00:00'),
      status: EventStatus.PUBLISHED,
      organizerId: organizer1.id,
      ticketTiers: {
        create: [
          {
            name: 'Founder Pass',
            description: 'For startup founders',
            price: 500,
            quantity: 80,
            sold: 52,
            benefits: [
              'Event access',
              'Networking app access',
              'Pitch opportunity',
              'Drinks and snacks',
              'Name badge',
            ],
          },
          {
            name: 'Investor/Partner Pass',
            description: 'For investors and service providers',
            price: 1000,
            quantity: 30,
            sold: 18,
            benefits: [
              'VIP lounge access',
              'All founder pass benefits',
              'Private investor meetup',
              'Extended networking time',
            ],
          },
        ],
      },
    },
  })
  const event5 = await prisma.event.create({
    data: {
      title: 'Mumbai Marathon 2025',
      slug: 'mumbai-marathon-2025',
      description: `🏃‍♂️ Run for a Cause!
Join thousands of runners in India's biggest marathon event!
**Race Categories:**
• Full Marathon (42.195 km)
• Half Marathon (21.097 km)
• 10K Run
• 5K Fun Run
• Kids Dash (3 km)
**Why Participate:**
✓ Timed race with certificates
✓ Finisher medals for all
✓ Aid stations every 2 km
✓ Medical support on route
✓ Post-race refreshments
✓ Proceeds go to charity
**Route Highlights:**
Starting from Gateway of India, passing through:
- Marine Drive
- Worli Sea Face
- Bandra-Worli Sea Link
- And back!
**Important:**
- Pick up race kit 2 days before
- Start time: 5:30 AM
- Cut-off times apply
- No refunds
Train hard, run strong! 💪`,
      category: Category.SPORTS,
      coverImage: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1200&q=80',
      venue: 'Gateway of India (Start Point)',
      address: 'Apollo Bandar, Colaba',
      city: 'Mumbai',
      country: 'India',
      startDate: new Date('2025-08-15T05:30:00'),
      endDate: new Date('2025-08-15T12:00:00'),
      status: EventStatus.PUBLISHED,
      organizerId: organizer1.id,
      ticketTiers: {
        create: [
          {
            name: 'Full Marathon (42K)',
            description: 'Elite runners only',
            price: 2000,
            quantity: 500,
            sold: 342,
            benefits: [
              'Timed race',
              'Finisher medal',
              'Race T-shirt',
              'Digital certificate',
              'Post-race meal',
              'Timing chip',
            ],
          },
          {
            name: 'Half Marathon (21K)',
            description: 'Most popular category',
            price: 1500,
            quantity: 1000,
            sold: 678,
            benefits: [
              'Timed race',
              'Finisher medal',
              'Race T-shirt',
              'Digital certificate',
              'Refreshments',
            ],
          },
          {
            name: '10K Run',
            description: 'Perfect for beginners',
            price: 800,
            quantity: 1500,
            sold: 892,
            benefits: [
              'Timed race',
              'Finisher medal',
              'Race T-shirt',
              'Refreshments',
            ],
          },
          {
            name: '5K Fun Run',
            description: 'For everyone!',
            price: 500,
            quantity: 2000,
            sold: 1245,
            benefits: [
              'Participation certificate',
              'T-shirt',
              'Refreshments',
            ],
          },
        ],
      },
    },
  })
  console.log('✅ Created 5 events with ticket tiers\n')
  // Create sample bookings
  console.log('🎫 Creating bookings...')
  const booking1 = await prisma.booking.create({
    data: {
      userId: user1.id,
      eventId: event1.id,
      attendeeName: user1.name!,
      attendeeEmail: user1.email,
      attendeePhone: '+91 9876543210',
      totalAmount: 3999,
      status: 'CONFIRMED',
      tickets: {
        create: [
          {
            tierId: (await prisma.ticketTier.findFirst({ where: { eventId: event1.id, name: 'General Weekend Pass' } }))!.id,
            qrCode: `QR-${Date.now()}-1`,
          },
        ],
      },
    },
  })
  const booking2 = await prisma.booking.create({
    data: {
      userId: user2.id,
      eventId: event3.id,
      attendeeName: user2.name!,
      attendeeEmail: user2.email,
      attendeePhone: '+91 8765432109',
      totalAmount: 9000,
      status: 'CONFIRMED',
      tickets: {
        create: [
          {
            tierId: (await prisma.ticketTier.findFirst({ where: { eventId: event3.id, name: 'Standard Table for 2' } }))!.id,
            qrCode: `QR-${Date.now()}-2`,
          },
        ],
      },
    },
  })
  console.log('✅ Created 2 bookings with tickets\n')
  // Create reviews
  console.log('⭐ Creating reviews...')
  await prisma.review.create({
    data: {
      userId: user1.id,
      eventId: event1.id,
      rating: 5,
      comment: 'Amazing festival! The lineup was incredible and the organization was top-notch. Can\'t wait for next year!',
    },
  })
  await prisma.review.create({
    data: {
      userId: user2.id,
      eventId: event3.id,
      rating: 5,
      comment: 'Absolutely divine experience! The food was exquisite and the wine pairings were perfect. Worth every rupee!',
    },
  })
  console.log('✅ Created 2 reviews\n')
  // Summary
  console.log('🎉 Seed completed successfully!\n')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('📊 SUMMARY:')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('✅ Users: 4 (2 attendees, 1 organizer, 1 admin)')
  console.log('✅ Events: 5 with ticket tiers')
  console.log('✅ Bookings: 2 with tickets')
  console.log('✅ Reviews: 2')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
  console.log('🔐 TEST CREDENTIALS:')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('User:      john@example.com / password123')
  console.log('User 2:    alice@example.com / password123')
  console.log('Organizer: sarah@eventpro.com / password123')
  console.log('Admin:     admin@eventconnect.com / password123')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')
}
main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
  


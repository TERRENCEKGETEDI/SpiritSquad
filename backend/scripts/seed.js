const bcrypt = require('bcryptjs');
const { sequelize, User, Branch, Event, Resource, Sponsor, News, Leadership } = require('../models');

const seedDatabase = async () => {
  try {
    // Sync database
    await sequelize.sync({ force: true });
    console.log('Database synced.');

    // Hash default password
    const hashedPassword = await bcrypt.hash('password123', 10);

    // Seed Branches
    const branches = await Branch.bulkCreate([
      {
        name: 'Computer Science',
        university: 'University of Zululand',
        province: 'KwaZulu-Natal',
      },
      {
        name: 'Information Technology',
        university: 'Durban University of Technology',
        province: 'KwaZulu-Natal',
      },
      {
        name: 'Software Engineering',
        university: 'Mangosuthu University of Technology',
        province: 'KwaZulu-Natal',
      },
      {
        name: 'Computer Science',
        university: 'University of Cape Town',
        province: 'Western Cape',
      },
      {
        name: 'Information Systems',
        university: 'University of Pretoria',
        province: 'Gauteng',
      },
    ]);
    console.log('Branches seeded.');

    // Seed Users (Members)
    const users = await User.bulkCreate([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: hashedPassword,
        status: 'Approved',
        branch_id: branches[0].id, // Computer Science - University of Zululand
        becRole: 'Member',
        isAlumni: false,
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: hashedPassword,
        status: 'Approved',
        branch_id: branches[1].id, // Information Technology - DUT
        becRole: 'BEC Committee',
        isAlumni: false,
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        password: hashedPassword,
        status: 'Alumni',
        branch_id: branches[2].id, // Software Engineering - MUT
        becRole: 'NEC Member',
        isAlumni: true,
        graduationYear: 2022,
      },
      {
        name: 'Master Admin',
        email: 'master@natessa.org',
        password: hashedPassword,
        status: 'Approved',
        branch_id: branches[0].id, // Computer Science - University of Zululand
        becRole: 'Master Admin',
        isAlumni: false,
      },
    ]);
    console.log('Users seeded.');

    // Seed Events
    await Event.bulkCreate([
      {
        title: 'Tech Workshop',
        date: '2025-10-01',
        description: 'Learn about new technologies.',
        location: 'Online',
        time: '10:00 AM',
      },
      {
        title: 'Networking Event',
        date: '2025-10-15',
        description: 'Connect with professionals.',
        location: 'Campus Hall',
        time: '2:00 PM',
      },
      {
        title: 'Hackathon',
        date: '2025-11-01',
        description: 'Build innovative solutions.',
        location: 'Tech Lab',
        time: '9:00 AM',
      },
    ]);
    console.log('Events seeded.');

    // Seed Resources
    await Resource.bulkCreate([
      {
        title: 'Past Paper 1',
        type: 'PDF',
        description: 'Math past paper.',
        url: '#',
      },
      {
        title: 'Video Lecture',
        type: 'Video',
        description: 'Intro to CS.',
        url: '#',
      },
      {
        title: 'Study Guide',
        type: 'Document',
        description: 'Physics guide.',
        url: '#',
      },
    ]);
    console.log('Resources seeded.');

    // Seed Sponsors
    await Sponsor.bulkCreate([
      {
        company: 'Tech Corp',
        contact: 'John Doe',
        email: 'john@techcorp.com',
        level: 'Gold',
        logo: '/logo1.png',
        description: 'Leading tech company.',
        status: 'Approved',
      },
      {
        company: 'Innovate Ltd',
        contact: 'Jane Smith',
        email: 'jane@innovate.com',
        level: 'Silver',
        logo: '/logo2.png',
        description: 'Innovation experts.',
        status: 'Approved',
      },
    ]);
    console.log('Sponsors seeded.');

    // Seed News (assign author_id to first user for simplicity)
    await News.bulkCreate([
      {
        title: 'Welcome to NaTeSA 2025',
        content: 'We are excited to announce the start of the new academic year...',
        date: '2025-09-01',
        author_id: users[0].id, // Admin-like
      },
      {
        title: 'Upcoming Tech Workshop',
        content: 'Join us for an exciting workshop on emerging technologies...',
        date: '2025-09-15',
        author_id: users[1].id, // BEC Committee
      },
      {
        title: 'New Resources Available',
        content: 'We have added new study materials to our resources hub...',
        date: '2025-09-20',
        author_id: users[1].id, // Resources Team
      },
    ]);
    console.log('News seeded.');

    // Seed Leadership
    await Leadership.bulkCreate([
      {
        name: 'John Doe',
        position: 'President',
        branch: 'Computer Science',
        email: 'president@natessa.org',
        bio: 'Passionate about technology and education.',
      },
      {
        name: 'Jane Smith',
        position: 'Vice President',
        branch: 'Information Technology',
        email: 'vp@natessa.org',
        bio: 'Focused on community building and innovation.',
      },
      {
        name: 'Bob Johnson',
        position: 'Secretary',
        branch: 'Software Engineering',
        email: 'secretary@natessa.org',
        bio: 'Organized and detail-oriented leader.',
      },
    ]);
    console.log('Leadership seeded.');

    console.log('Seeding completed successfully.');
  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    await sequelize.close();
  }
};

seedDatabase();
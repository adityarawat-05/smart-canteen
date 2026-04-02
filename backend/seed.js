/**
 * Seed script to create initial admin user and menu items
 * Run with: node seed.js
 */

const bcrypt = require('bcryptjs');
const { writeJSON } = require('./config/db');
const { FILES, ROLES, ORDER_STATUS } = require('./config/constants');

async function seed() {
  console.log('🌱 Seeding database...');

  try {
    // Create admin user
    const adminPassword = await bcrypt.hash('password123', 10);
    const adminUser = {
      id: 1,
      name: 'Admin User',
      email: 'admin@smartcanteen.com',
      password: adminPassword,
      role: ROLES.ADMIN,
      createdAt: new Date().toISOString(),
    };

    // Create test student user
    const studentPassword = await bcrypt.hash('password123', 10);
    const studentUser = {
      id: 2,
      name: 'Test Student',
      email: 'test@student.com',
      password: studentPassword,
      role: ROLES.USER,
      createdAt: new Date().toISOString(),
    };

    const users = [adminUser, studentUser];
    writeJSON(FILES.USERS, users);
    console.log('✅ Created users');
    console.log('   - Admin: admin@smartcanteen.com / password123');
    console.log('   - Student: test@student.com / password123');

    // Menu items are already seeded in menuItems.json
    console.log('✅ Menu items already seeded in menuItems.json');

    // Initialize empty orders
    writeJSON(FILES.ORDERS, []);
    console.log('✅ Initialized orders database');

    console.log('\n✨ Database seeding complete!');
    console.log('\n📝 You can now test with:');
    console.log('   Email: admin@smartcanteen.com');
    console.log('   Password: password123\n');
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
}

seed();

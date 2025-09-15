const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const { nanoid } = require('nanoid');

const prisma = new PrismaClient();

async function createAdminUser() {
  // Default admin credentials - change these for security
  const email = 'admin@example.com';
  const password = 'AdminPass123!'; // You should change this to a secure password
  
  try {
    // Check if admin user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        role: 'admin'
      }
    });
    
    if (existingUser) {
      console.log('Admin user already exists!');
      console.log('Email:', existingUser.email);
      console.log('User ID:', existingUser.id);
      return;
    }
    
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 14);
    
    // Create admin user
    const adminUser = await prisma.user.create({
      data: {
        id: nanoid(),
        email: email,
        password: hashedPassword,
        role: 'admin',
      },
    });
    
    console.log('Admin user created successfully!');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('User ID:', adminUser.id);
    console.log('\nIMPORTANT: Remember to change the default password after logging in for the first time!');
  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdminUser();
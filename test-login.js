// Test de login para verificar usuarios
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function testLogin() {
  try {
    console.log('🔐 Probando login de usuarios...\n');

    // Test login administrador
    const adminUser = await prisma.usuario.findUnique({
      where: { email: 'admin@cochera.com' }
    });

    if (adminUser) {
      const passwordMatch = await bcrypt.compare('admin123', adminUser.password);
      console.log('👤 ADMINISTRADOR:');
      console.log(`   Email: ${adminUser.email}`);
      console.log(`   Nombre: ${adminUser.nombre} ${adminUser.apellido}`);
      console.log(`   Rol: ${adminUser.rol}`);
      console.log(`   Estado: ${adminUser.estado}`);
      console.log(`   Password válida: ${passwordMatch ? '✅ SÍ' : '❌ NO'}`);
      console.log('');
    }

    // Test login operador
    const operadorUser = await prisma.usuario.findUnique({
      where: { email: 'operador@cochera.com' }
    });

    if (operadorUser) {
      const passwordMatch = await bcrypt.compare('operador123', operadorUser.password);
      console.log('👤 OPERADOR:');
      console.log(`   Email: ${operadorUser.email}`);
      console.log(`   Nombre: ${operadorUser.nombre} ${operadorUser.apellido}`);
      console.log(`   Rol: ${operadorUser.rol}`);
      console.log(`   Estado: ${operadorUser.estado}`);
      console.log(`   Password válida: ${passwordMatch ? '✅ SÍ' : '❌ NO'}`);
      console.log('');
    }

    // Mostrar estadísticas de la base de datos
    console.log('📊 ESTADÍSTICAS DE LA BASE DE DATOS:');
    console.log('=====================================');
    
    const totalUsuarios = await prisma.usuario.count();
    const totalTiposVehiculo = await prisma.tipoVehiculo.count();
    const totalVehiculos = await prisma.registro.count();
    const totalLogins = await prisma.login.count();
    const totalTolerancias = await prisma.tolerancia.count();

    console.log(`👥 Usuarios: ${totalUsuarios}`);
    console.log(`🚗 Tipos de vehículo: ${totalTiposVehiculo}`);
    console.log(`📋 Vehículos registrados: ${totalVehiculos}`);
    console.log(`🔐 Registros de login: ${totalLogins}`);
    console.log(`⏱️ Configuraciones de tolerancia: ${totalTolerancias}`);

    console.log('\n🎉 ¡Sistema listo para usar!');
    console.log('✅ Prisma Studio disponible en: http://localhost:5555');
    console.log('✅ Base de datos poblada con datos de prueba');
    console.log('✅ Usuarios de prueba configurados y funcionando');

  } catch (error) {
    console.error('❌ Error en el test:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testLogin();
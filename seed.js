// Script para insertar datos iniciales usando Prisma Client
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function insertarDatosIniciales() {
  try {
    console.log('🚀 Iniciando inserción de datos...');

    // 1. Insertar tipos de vehículos
    console.log('📋 Insertando tipos de vehículos...');
    const tiposVehiculo = await prisma.tipoVehiculo.createMany({
      data: [
        { tipo: 'Auto', valor: 5.00, descripcion: 'Vehículo particular estándar', activo: true },
        { tipo: 'Moto', valor: 2.50, descripcion: 'Motocicleta o scooter', activo: true },
        { tipo: 'Camioneta', valor: 7.50, descripcion: 'Camioneta pickup o SUV', activo: true },
        { tipo: 'Furgón', valor: 10.00, descripcion: 'Furgón o van comercial', activo: true },
        { tipo: 'Bicicleta', valor: 1.00, descripcion: 'Bicicleta convencional o eléctrica', activo: true },
        { tipo: 'Taxi', valor: 6.00, descripcion: 'Taxi o vehículo de servicio público', activo: true }
      ],
      skipDuplicates: true
    });
    console.log(`✅ ${tiposVehiculo.count} tipos de vehículos insertados`);

    // 2. Insertar configuración de tolerancia
    console.log('⏱️ Insertando configuración de tolerancia...');
    const tolerancias = await prisma.tolerancia.createMany({
      data: [
        { nombre: 'Tolerancia Estándar', minutosGracia: 5, descripcion: 'Tolerancia de 5 minutos sin cobro adicional', activo: true },
        { nombre: 'Tolerancia Premium', minutosGracia: 10, descripcion: 'Tolerancia de 10 minutos para clientes premium', activo: true },
        { nombre: 'Tolerancia Mínima', minutosGracia: 3, descripcion: 'Tolerancia mínima de 3 minutos', activo: false }
      ],
      skipDuplicates: true
    });
    console.log(`✅ ${tolerancias.count} configuraciones de tolerancia insertadas`);

    // 3. Insertar usuarios con contraseñas hasheadas
    console.log('👥 Insertando usuarios del sistema...');
    
    const passwordAdmin = await bcrypt.hash('admin123', 10);
    const passwordOperador = await bcrypt.hash('operador123', 10);
    const passwordSupervisor = await bcrypt.hash('supervisor123', 10);

    const usuarioAdmin = await prisma.usuario.create({
      data: {
        id: '00000000-0000-0000-0000-000000000001',
        nombre: 'Administrador',
        apellido: 'Sistema',
        email: 'admin@cochera.com',
        password: passwordAdmin,
        rol: 'ADMINISTRADOR',
        estado: 'ACTIVO'
      }
    });
    console.log(`✅ Usuario administrador creado: ${usuarioAdmin.email}`);

    const usuarioOperador = await prisma.usuario.create({
      data: {
        id: '00000000-0000-0000-0000-000000000002',
        nombre: 'Carlos',
        apellido: 'Operador',
        email: 'operador@cochera.com',
        password: passwordOperador,
        rol: 'OPERADOR',
        estado: 'ACTIVO'
      }
    });
    console.log(`✅ Usuario operador creado: ${usuarioOperador.email}`);

    const usuarioSupervisor = await prisma.usuario.create({
      data: {
        id: '00000000-0000-0000-0000-000000000003',
        nombre: 'María',
        apellido: 'Supervisor',
        email: 'supervisor@cochera.com',
        password: passwordSupervisor,
        rol: 'SUPERVISOR',
        estado: 'ACTIVO'
      }
    });
    console.log(`✅ Usuario supervisor creado: ${usuarioSupervisor.email}`);

    // 4. Insertar registros de login
    console.log('🔐 Insertando registros de login...');
    const logins = await prisma.login.createMany({
      data: [
        {
          idlogin: '00000000-0000-0000-0000-000000000001',
          user: 'admin',
          password: 'admin123',
          categoria: 'ADMINISTRADOR',
          ipAddress: '127.0.0.1'
        },
        {
          idlogin: '00000000-0000-0000-0000-000000000002',
          user: 'operador',
          password: 'operador123',
          categoria: 'OPERADOR',
          ipAddress: '127.0.0.1'
        },
        {
          idlogin: '00000000-0000-0000-0000-000000000003',
          user: 'supervisor',
          password: 'supervisor123',
          categoria: 'SUPERVISOR',
          ipAddress: '127.0.0.1'
        }
      ],
      skipDuplicates: true
    });
    console.log(`✅ ${logins.count} registros de login insertados`);

    // 5. Insertar algunos vehículos de ejemplo
    console.log('🚗 Insertando registros de vehículos...');
    const registros = await prisma.registro.createMany({
      data: [
        { placa: 'ABC123', marca: 'Toyota', modelo: 'Corolla', color: 'Blanco', estado: 'ACTIVO' },
        { placa: 'XYZ789', marca: 'Honda', modelo: 'CBR600', color: 'Rojo', estado: 'ACTIVO' },
        { placa: 'DEF456', marca: 'Ford', modelo: 'Ranger', color: 'Azul', estado: 'ACTIVO' },
        { placa: 'GHI789', marca: 'Nissan', modelo: 'Sentra', color: 'Negro', estado: 'ACTIVO' },
        { placa: 'JKL012', marca: 'Yamaha', modelo: 'MT-07', color: 'Verde', estado: 'ACTIVO' },
        { placa: 'MNO345', marca: 'Chevrolet', modelo: 'Suburban', color: 'Gris', estado: 'ACTIVO' }
      ],
      skipDuplicates: true
    });
    console.log(`✅ ${registros.count} vehículos registrados`);

    console.log('\n🎉 ¡Datos iniciales insertados exitosamente!');
    console.log('\n📋 CREDENCIALES DE ACCESO:');
    console.log('================================');
    console.log('👤 ADMINISTRADOR:');
    console.log('   Email: admin@cochera.com');
    console.log('   Password: admin123');
    console.log('\n👤 OPERADOR:');
    console.log('   Email: operador@cochera.com');
    console.log('   Password: operador123');
    console.log('\n👤 SUPERVISOR:');
    console.log('   Email: supervisor@cochera.com');
    console.log('   Password: supervisor123');
    console.log('================================');

  } catch (error) {
    console.error('❌ Error insertando datos:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Ejecutar la función
insertarDatosIniciales();
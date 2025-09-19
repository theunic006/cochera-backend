// Configuración de conexión a Supabase (ESM)
import { supabase } from './supabase.js';

// Función para probar la conexión a Supabase
async function testConnection() {
  try {
    console.log('🔍 Consultando tabla tipovehiculo...');
    
    const { data, error } = await supabase
      .from('tipovehiculo')
      .select('*');
    
    if (error) {
      console.error('❌ Error de conexión a Supabase:', error);
      return false;
    }
    
    console.log('✅ Conectado exitosamente a Supabase');
    console.log('📋 Datos de tipovehiculo:');
    console.log(data);
    console.log(`📊 Total de registros: ${data.length}`);
    
    return true;
  } catch (err) {
    console.error('❌ Error al probar conexión:', err);
    return false;
  }
}

// Probar conexión al iniciar
testConnection();

export default supabase;

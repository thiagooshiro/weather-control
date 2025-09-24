import sequelize from '../config/db.js';
import User from '../models/User.js';
import SearchHistory from '../models/SearchHistory.js';

const syncDatabase = async () => {
  try {
    console.log('🔄 Sincronizando banco de dados...');
    
    // Obter informações das tabelas antes da sincronização
    const [results] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
    `);
    
    const existingTables = results.map(row => row.table_name);
    console.log(`📊 Tabelas existentes: ${existingTables.length > 0 ? existingTables.join(', ') : 'Nenhuma'}`);
    
    // Sincronizar todos os modelos
    await sequelize.sync({ force: false }); // force: false = não recriar tabelas existentes
    
    // Obter informações das tabelas após a sincronização
    const [newResults] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
    `);
    
    const allTables = newResults.map(row => row.table_name);
    const newTables = allTables.filter(table => !existingTables.includes(table));
    
    console.log('✅ Banco de dados sincronizado com sucesso!');
    console.log(`📋 Total de tabelas: ${allTables.length}`);
    
    if (newTables.length > 0) {
      console.log('🆕 Novas tabelas criadas:');
      newTables.forEach(table => {
        console.log(`   - ${table}`);
      });
    } else {
      console.log('ℹ️  Nenhuma nova tabela foi criada (todas já existiam)');
    }
    
    console.log(`📝 Todas as tabelas: ${allTables.join(', ')}`);
    console.log('📋 Modelos disponíveis:');
    console.log('   - Users (usuários)');
    console.log('   - SearchHistory (histórico de buscas)');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao sincronizar banco de dados:', error);
    process.exit(1);
  }
};

syncDatabase();

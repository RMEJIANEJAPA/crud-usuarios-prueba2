require('dotenv').config();
const { testConnection } = require('./src/config/database');
const app = require('./src/app');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await testConnection();
    app.listen(PORT, () =>
      console.log(`🚀  Servidor corriendo en http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error('❌  No se pudo conectar a la base de datos:', err.message);
    process.exit(1);
  }
})();

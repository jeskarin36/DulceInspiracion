import bcrypt from 'bcryptjs';

const generarHash = async () => {
  const passwordPlana = 'francelis36';
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(passwordPlana, salt);
  console.log('🔑 Tu hash es:\n', hash);
};

generarHash();
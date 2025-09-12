const WhatsAppBot = require('./whatsapp');

// Start WhatsApp Bot
const bot = new WhatsAppBot();
bot.start();

console.log('🚀 WhatsApp Health Bot Starting...');
console.log('📱 Scan QR code to connect WhatsApp');
console.log('🏥 Ready to help with health queries in Odia, Hindi & English');

// Keep the process running
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down WhatsApp Bot...');
  process.exit(0);
});
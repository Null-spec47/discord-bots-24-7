require('dotenv').config();
const { spawn } = require('child_process');

console.log('🚀 Starting All Discord Bots...');
console.log('📱 Ultimate Self Bot System (2025 Edition)');
console.log('🔥 6 Bots Starting Simultaneously');
console.log('');

// Function to start a bot
function startBot(botFile, botName) {
    const bot = spawn('node', [botFile], {
        stdio: 'inherit',
        cwd: __dirname
    });

    bot.on('error', (error) => {
        console.error(`❌ ${botName} Error:`, error);
        // Restart bot after 5 seconds
        setTimeout(() => {
            console.log(`🔄 Restarting ${botName}...`);
            startBot(botFile, botName);
        }, 5000);
    });

    bot.on('exit', (code) => {
        console.log(`⚠️ ${botName} exited with code ${code}`);
        // Restart bot after 3 seconds
        setTimeout(() => {
            console.log(`🔄 Restarting ${botName}...`);
            startBot(botFile, botName);
        }, 3000);
    });

    console.log(`✅ ${botName} started successfully`);
}

// Start all bots
const bots = [
    { file: 'bot1.js', name: 'Bot 1' },
    { file: 'bot2.js', name: 'Bot 2' },
    { file: 'bot3.js', name: 'Bot 3' },
    { file: 'bot4.js', name: 'Bot 4' },
    { file: 'bot5.js', name: 'Bot 5' },
    { file: 'bot6.js', name: 'Bot 6' }
];

bots.forEach(bot => {
    startBot(bot.file, bot.name);
});

// Keep the main process alive
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down all bots...');
    process.exit(0);
});

// Prevent crashes
process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

console.log('🎯 All bots started! System running 24/7...');

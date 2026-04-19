const http = require('http');
http.createServer((req, res) => {
  res.write('Bot Online!');
  res.end();
}).listen(8080);

const { Client, GatewayIntentBits } = require('discord.js');

// Configuração do Bot
const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent
    ] 
});

// COLE SEU TOKEN ABAIXO ENTRE AS ASPAS
const TOKEN = '0ca7f27f07b60ef6a19aa61dc5d1ec67c9948c2e797fcd77523210008b229757'; 

client.on('ready', () => {
    console.log(`Bot logado como ${client.user.tag}!`);
});

client.on('messageCreate', async (message) => {
    // Ignora mensagens do próprio bot
    if (message.author.bot) return;

    // Comando !jogo [nome]
    if (message.content.startsWith('!jogo ')) {
        const nomeJogo = message.content.split('!jogo ')[1];
        
        try {
            // Consulta a API do Speedrun.com
            const url = `https://www.speedrun.com/api/v1/games?name=${encodeURIComponent(nomeJogo)}`;
            const resposta = await fetch(url);
            const dados = await resposta.json();

            if (dados.data && dados.data.length > 0) {
                const jogo = dados.data[0];
                const nome = jogo.names.international;
                const link = jogo.weblink;
                
                message.reply(`🎮 **Jogo encontrado:** ${nome}\n🔗 **Link:** ${link}`);
            } else {
                message.reply('❌ Não achei esse jogo no Speedrun.com.');
            }
        } catch (erro) {
            console.error(erro);
            message.reply('⚠️ Ocorreu um erro ao pesquisar o jogo.');
        }
    }
});

client.login(TOKEN);

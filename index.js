const http = require('http');
const { Client, GatewayIntentBits } = require('discord.js');

// 1. Servidor Web para o Render não desligar o bot
http.createServer((req, res) => {
  res.write('Bot Online!');
  res.end();
}).listen(8080);

// 2. Configuração das Intenções (Intents)
const client = new Client({ 
    intents: [
        GatewayIntentBits.Guilds, 
        GatewayIntentBits.GuildMessages, 
        GatewayIntentBits.MessageContent
    ] 
});

// 3. Evento: Quando o bot liga
client.on('ready', () => {
    console.log(`✅ Sucesso! Bot logado como ${client.user.tag}`);
});

// 4. Evento: Lógica do Comando !jogo
client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content.startsWith('!jogo ')) {
        const nomeJogo = message.content.split('!jogo ')[1];
        
        try {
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
            console.error('Erro na API:', erro);
            message.reply('⚠️ Ocorreu um erro ao pesquisar o jogo.');
        }
    }
});

// 5. Login (Use a variável de ambiente do Render ou cole o token real aqui)
const TOKEN = process.env.TOKEN || 'COLE_SEU_TOKEN_AQUI'; 
client.login(TOKEN);

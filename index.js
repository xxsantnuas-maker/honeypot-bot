const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

const HONEYPOT_CHANNEL_ID = '1434020328002027642';
const EXEMPT_ROLE_IDS = ['1302716671718592641', '1425618119912849439']; // roles que NO se banean

client.once('ready', () => console.log(`Conectado: ${client.user.tag}`));

client.on('messageCreate', async (message) => {
  if (!message.guild || message.author.bot) return;
  if (message.channel.id !== HONEYPOT_CHANNEL_ID) return;
  const member = message.member;
  if (!member) return;
  if (member.permissions.has(PermissionsBitField.Flags.BanMembers)) return;
  if (member.roles.cache.some(role => EXEMPT_ROLE_IDS.includes(role.id))) return;
  try {
    await message.delete().catch(()=>{});
    await message.guild.members.ban(message.author.id, { reason: 'Honeypot: escribió en canal reservado' });
  } catch (e) { console.error(e); }
});

client.login('MTQzNDAxNjg1ODY3NTA4OTQyMA.GqUZUP.4b-LHMjBcL44Wi_EfzBXrWauF9geaOM7iaKatg');

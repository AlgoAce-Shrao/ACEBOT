//Steps::

// Step 1: Initialize your project (npm init -y)
// Step 2: Install dependencies (discord.js, dotenv)
// Step 3: Create your project structure
// Step 4: Setup the .env file to store your bot token
// Step 5: Create index.js and setup basic bot client




//not done as of now  11-13
// Step 11: Add admin role check before running admin-only commands

// Step 13: Add a sample admin command like "!kick" (only works for admins)
// Step 14: Start your bot (node index.js)

require('dotenv').config();
const { Client, Events, GatewayIntentBits, Guild } = require("discord.js");

// Step 6: Enable and add required Gateway Intents
const client = new Client({
  intents: [GatewayIntentBits.Guilds,           //Lets your bot know which servers (guilds) it’s in, and keeps track of channels and roles.
            GatewayIntentBits.GuildMessages ,    //Allows your bot to receive messages sent in servers.
            GatewayIntentBits.MessageContent ,   //Lets your bot actually read the text content of messages (the message body).
            GatewayIntentBits.GuildMembers
        ],
}); // a virtual client thru which we can interact to the server




// Step 7: Login your bot
client.login(process.env.DISCORD_TOKEN);

// // Step 8: Listen for ready event (to confirm bot is online)
client.once('clientReady',()=>{
    console.log(`Logged in as ${client.user.tag}`);
    
})

// Step 9: Listen for new member join event (send welcome message)
client.on('guildMemberAdd',(member)=>{
    const channel=member.guild.systemChannel;
    if(channel) channel.send(`Welcome to the server,${member.user.username}`);
})


// Step 10: Listen for messages (for simple text commands)
client.on('messageCreate',(message)=>{
    //check->if the msg is from bot then ignore it
    if(message.author.bot || message.content.startsWith("ask")) return;

    // another function like if user write create <the site name> generates the short url and redorects them to it..
    if(message.content.startsWith("create")){
        const url=message.content.split('create')[1];
        return message.reply({
            content:"Generating short id for "+ url,
        });
    }else{
        message.reply({
        content:"Hey!!!👋 I am AceBot...Ur personal assistant..I maintain this server "
    })
    }

    
})



// Step 12: Add a sample command like "!ping"
client.on('interactionCreate',async interaction=>{

    if(!interaction.isChatInputCommand()) return;

    if(interaction.commandName==='ping'){
        await interaction.reply('Pong!!');
    }

    if(interaction.commandName==='hello'){
        await interaction.reply('Hey there👋!! I am ur friendly Bot !!');
    }

   

    
})





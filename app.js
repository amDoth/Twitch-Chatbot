require('dotenv').config()

const { Permission } = require('@aws-sdk/client-s3')
const tmi = require('tmi.js')
const notifier = require('node-notifier')

const client = new tmi.Client({
  options: { debug: true },
  channels: ['Doth_mar'],
  identity: {
    username: process.env.TWITCH_BOT_USERNAME,
    password: process.env.TWITCH_OAUTH_TOKEN,
  },
})

client.connect()

client.on('message', (channel, tags, message, self) => {
  console.log(`${tags['display-name']}: ${message}`)

  notifier.notify({
    title: `${tags['display-name']}`,
    message: `${message}`,
  })
  if (message == '!shoutout') {
    client.say(channel, 'yo shoutout to that guy what a guy')
  }
})

import Server  from './Server.js'

const server = Server.create()
server.init()

server.send(window.screen.availWidth)
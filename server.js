const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

let messages = [];

io.on('connection', (socket) => {
    console.log('Пользователь подключился:', socket.id);
    
    socket.emit('history', messages);

    socket.on('sendMessage', (data) => {
        const message = {
            text: data.text,
            author: data.author,
            time: new Date().toLocaleTimeString(),
            id: Date.now()
        };
        messages.push(message);
        if (messages.length > 100) messages.shift();
        io.emit('newMessage', message);
    });
});

server.listen(3000, () => {
    console.log('Сервер запущен на http://localhost:3000');
});
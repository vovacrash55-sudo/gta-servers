const io = require('socket.io')(process.env.PORT || 3000, {
    cors: { origin: "*" } 
});

let players = {};

io.on('connection', (socket) => {
    socket.on('update', (data) => {
        players[socket.id] = data;
        io.emit('opponents', players); 
    });

    socket.on('disconnect', () => {
        delete players[socket.id];
        io.emit('playerLeft', socket.id);
    });
});

console.log("Сервер запущен!");
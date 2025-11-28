
const http = require('http');
const { Server } = require("socket.io");
const express = require('express');
const path = require('path');

const app = express();
const server = http.createServer(app);

// 初始化socket.io服务器，允许跨域
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // Vue开发服务器端口
    methods: ['GET', 'POST']
  }
});

// 提供静态文件服务（Vue编译后的文件）
app.use(express.static(path.join(__dirname, '../client')));

// 存储在线用户和消息历史
const onlineUsers = new Map();
const messageHistory = [];

// 监听客户端连接事件
io.on('connection', (socket) => {
  console.log('有客户连接', socket.id);
  
  // 用户加入聊天室
  socket.on('user_joined', (userData) => {
    onlineUsers.set(socket.id, {
      id: socket.id,
      name: userData.name,
      avatar: userData.avatar
    });
    
    // 通知所有用户更新在线列表
    io.emit('online_users', Array.from(onlineUsers.values()));
    
    // 发送消息历史给新用户
    socket.emit('message_history', messageHistory);
    
    // 广播用户加入消息
    const joinMessage = {
      id: Date.now(),
      type: 'system',
      content: `${userData.name} 加入了聊天室`,
      timestamp: new Date()
    };
    messageHistory.push(joinMessage);
    io.emit('chat_message', joinMessage);
  });

  // 接收客户端发送的消息
  socket.on('chat_message', (msgData) => {
    const user = onlineUsers.get(socket.id);
    if (user) {
      const message = {
        id: Date.now(),
        type: 'user',
        senderId: socket.id,
        senderName: user.name,
        content: msgData.content,
        timestamp: new Date()
      };
      
      // 存储消息
      messageHistory.push(message);
      
      // 广播给所有客户端
      io.emit('chat_message', message);
    }
  });

  // 用户断开连接
  socket.on('disconnect', () => {
    const user = onlineUsers.get(socket.id);
    if (user) {
      onlineUsers.delete(socket.id);
      
      // 通知所有用户更新在线列表
      io.emit('online_users', Array.from(onlineUsers.values()));
      
      // 广播用户离开消息
      const leaveMessage = {
        id: Date.now(),
        type: 'system',
        content: `${user.name} 离开了聊天室`,
        timestamp: new Date()
      };
      messageHistory.push(leaveMessage);
      io.emit('chat_message', leaveMessage);
    }
    console.log('有客户端断开连接', socket.id);
  });
});

// 启动服务器
const PORT = process.env.PORT || 5500;
server.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});


// const express = require('express');
// const { createServer } = require('node:http');
// const { join } = require('node:path');
// const { Server } = require('socket.io');

// const app = express();
// const server = createServer(app);
// const io = new Server(server);

// app.get('/', (req, res) => {
//   res.sendFile(join(__dirname, 'index.html'));
// });

// io.on('connection', (socket) => {
//   //console.log('a user connected');
//   socket.on('chat message', (msg) => {
//     console.log('message: ' + msg);
//   });
// });

// server.listen(3000, () => {
//   console.log('server running at http://localhost:3000');
// });
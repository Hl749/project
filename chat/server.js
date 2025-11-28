//导入http模块，用于创建http服务器
const http = require('http')

//从 socket.io 库中解构出 Server 类
const { Server } = require('socket.io')

//导入 Express 框架，用于创建 Web 应用和路由
const express = require('express')

//// 创建 Express 应用实例，用于定义路由、中间件等
const app = express()

// 使用 http.createServer() 方法创建一个 HTTP 服务器
// 并将 Express 应用作为请求处理器传入
// 这样 HTTP 服务器就能处理 Express 定义的所有路由和中间件
const server = http.createServer(app)
const cors = require('cors');

const jwt = require('jsonwebtoken')
const jwtkey = 'bshjddygfldlsfslvcsjhasd'

app.use(express.json())
app.use(cors())
//数据库用户
const database = { username: 'hl', passwd: '123456' }
console.log('你好')

//登录生成JWT
app.post('/login', (req, res) => {
  const { name, passwd } = req.body
  if (name == database.username && passwd == database.passwd) {
    jwt.sign(
      {name},
      jwtkey,
      {expiresIn:'1h'},
      (err,token)=>{
        if(err){
          res.json('错误'+err.message)
          console.log('错误')
        }
        else{
          res.json({name,message:'你好',token})
          console.log(token)
        }
      }

    )
  }
})
app.get('/afterlogin',(req,res)=>{
  const headers=req.headers
  const token=headers['authorization'].split(' ')[1]

  console.log(token)
  jwt.verify(token,jwtkey,(err,payload)=>{
    if(err){
      console.log('错误')
    }
    res.json({message:'认证成功'})
  })
})

// 初始化socket.io服务器，允许跨域
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // Vue开发服务器端口(前端地址)
    methods: ['GET', 'POST']
  }
}
);
let client_list = []
//当客户端成功连接到服务器时，触发 connection 事件
io.on('connection', (socket) => {
  //将接收的消息，发送到除了当前客户端的其它客户
  let name = socket.handshake.query.nickName
  client_list = client_list.filter(client => client.name !== name)
  if (!client_list.some(r => r.name === name)) {
    client_list.push({
      name,
      socket
    })
  }
  socket.broadcast.emit('hello', '欢迎' + name)

  //接收客户端发送的消息
  socket.on('chat', (data) => {
    //向所有客户端发送消息
    io.emit('responed', name + ':' + data)
  })
  socket.on('talk', (obj) => {
    let sk = client_list.find(r => r.name === obj.name_one)
    if (sk) {
      console.log(sk.name)
      sk.socket.emit('reply', obj.name + ':' + obj.msg)
    }
    else {
      console.log(obj.name)
    }

  })
  socket.on('disconnect', () => {
    //filter() 方法创建一个新数组,没有当前socket的
    client_list = client_list.filter(client => client.socket !== socket)
  })
})



server.listen(3000)
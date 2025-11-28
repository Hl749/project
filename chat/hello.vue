<template>
  <input type="text" v-model="name">名字
  <input type="text" v-model="passwd">密码

  <button @click="login">登录</button>
  <br>
  <input type="text" v-model="reserve">接收者
  <input type="text" v-model="massage">
  <button @click="submitHandle">提交</button>
  <br>
  <button @click='jump'>跳转</button>
  <ul ref="list"></ul>

</template>


<script>
import { io } from 'socket.io-client'
export default {
  data() {
    return {
      massage: '',
      name: '',
      passwd:'',
      socket:null,
      reserve:'',
      token:'',
    }
  },

  methods: {
    async login() {
      const require=await fetch('http://localhost:3000/login',{
        method:'POST',
        headers:{'Content-Type': 'application/json'},
        body:JSON.stringify({
            name:this.name,
            passwd:this.passwd
          })

      })
      const results= await require.json()
      this.token=results.token
      console.log(results)




      this.socket = io('http://localhost:3000', {
        query: {
          nickName: this.name,
        },
        transports: ['websocket', 'polling'], // 明确指定传输方式
        timeout: 10000 // 设置超时时间
      })
      this.setLisen()
    },
    async jump(){
      const require=await fetch('http://localhost:3000/afterlogin',{
        method:'GET',
        headers:{
        'authorization': "Bearer " + this.token,
        'Content-Type': 'application/json'
      }
        
      })
      console.log("Bearer "+this.token)
      const results=await require.json()
      console.log(results.message)
    },
    setLisen() {
      this.socket.on('connect', () => {
        console.log('连接成功，ID:', this.socket.id);
      });
      this.socket.on('hello', (data) => {
        var list = this.$refs.list
        //创建一个标签，并设置一个内容
        var li = document.createElement('li')
        li.textContent = data
        list.appendChild(li)
      })
      //监听断开连接事件
      this.socket.on('disconnect', () => {
        console.log('连接断开');
      });


      //接收服务端的信息
      this.socket.on('responed', (msg) => {
        var list = this.$refs.list
        //创建一个标签，并设置一个内容
        var li = document.createElement('li')
        li.textContent = msg
        list.appendChild(li)

      })
      this.socket.on('reply',(msg)=>{
        var list = this.$refs.list
        //创建一个标签，并设置一个内容
        var li = document.createElement('li')
        li.textContent = msg
        list.appendChild(li)
      })

    },
    submitHandle() {
      //向服务端发送消息
      if(this.reserve==''){
        this.socket.emit('chat', this.massage)
      }
      else{
        this.socket.emit('talk',{
          name:this.name,
          name_one:this.reserve,
          msg:this.massage
        })
        this.reserve=''
      }
    }
  }

}

</script>
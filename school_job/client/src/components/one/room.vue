<template>
    <div class="room">
        <div class="room_box">
            <div class="title">
                <div id="img_box"><img id="img1" src="" alt=""></div>
                <div id="user">{{tit}}</div>
            </div>
            <div class="content_box">
                <div>
                    <div><img src="" alt="头像"></div>
                    <div>{{昵称 }}</div>
                    <div>内容</div>
                </div>
            </div>
            <div class="in_box">
                <div class="in"><input type="text" v-model="message"></div>
                <div class="post_box" @click="sbtHandle"><img src="../one/img/post.png" alt=""></div>
            </div>
        </div>
    </div>
</template>
<script>
import { inject, onUnmounted, ref } from 'vue'
export default{
   
    data(){
        return{
            num1:'',
            num2:'',
            socket:inject('socket'),
            headimg:ref('../one/img/two.png'),
            tit:'',
            message:""
            
        }
    },
    mounted(){
       this.num1 = this.$route.query.r_num1 || this.$route.params.r_num1
       this.num2 = this.$route.query.r_num2 || this.$route.params.r_num2
       this.resetmean()
       this.socket.on('connect', () => {
            console.log('连接成功' + this.socket.id)
        })
       this.socket.on('group_rv',()=>{
        
       })
    },
    methods:{
        resetmean(){
            if(this.num2===''){
                // const img1=document.getElementById('img1')
                // img1.src='../one/img/three.png'
                // document.getElementById('user').textContent='群聊'
                headimg.value = '../one/img/three.png'
                tit.value = '群聊'
            }
            else{
                headimg.value = '../one/img/two.png'
                tit.value = this.num2.slice(-4)
            }
        },
        sbtHandle(){
            if(this.num2==''){
                this.socket.emit('group',this.message)
            }
        }
    }
}
</script>
<style scoped>
*{
    margin: 0;
    padding: 0;
}
.room{
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;   
}
.room_box{
    width: 60%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}
.title{
    width: 100%;
    height:30%;
    background:linear-gradient(rgb(92, 203, 240),rgb(141, 217, 243)) ;
    display: flex;
    flex-direction: row;
    align-items: center;
    border-radius: 20px;
    
}
#img_box{
    margin-left: 10px;
    width: 20%;
}
#img1{
    width: 50%;
}
#user{
    margin-left: 5px;
    font-size:25px;
    color: aliceblue;
    width: 20%;
}
.content_box{
    margin-top:-5px;
    width: 100%;
    height: 100px;
    border: none;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background-color: rgb(251, 246, 240);
}
.in_box{
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center; 
    column-gap: 5px;
}
.in{
    width: 60%;
    display: flex;
    justify-content: center;
    align-items: center; 
}
input{
    width: 85%;
    height: 35px;
    border: 1px solid black;
    border-radius: 10px;
}
input:hover{
    background: rgb(255, 247, 233);
}
.post_box{
    margin-left: 4px;
    width: 10%;
}
.post_box>img{
    /* margin-left: 5px; */
    width: 40%;
}
</style>
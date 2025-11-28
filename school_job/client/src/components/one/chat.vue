<template>
    <div class="chat">
    <div class="chat_box">
        <h3>通讯列表</h3>
        <hr>
        <br>
        <div class="box">
            <div class="sys_box" @click="manHandle">
                <div id="img_box"><img src="../one/img/three.png" alt="头像"></div>
                <div id="user">群聊</div>
            </div>
            <div class="sys_box" @click="sysHandle">
                <div id="img_box"><img src="../one/img/sys.png" alt="头像"></div>
                <div id="user">系统通知</div>
            </div>
            <div class="use_box" @click="userHandle(index)" v-for="(item, index) in chat_g" :key="index">
                <div id="img_box"><img src="../one/img/one.jpg" alt="头像"></div>
                <div id="user">{{ item.slice(-4) }}</div>
            </div>
        </div>

    </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            userNumber: '',
            user: '',
            chat_g: new Set()
        }
    },
    mounted() {
        this.userNumber = this.$route.query.t_num || this.$route.params.t_num
        this.user = this.$route.query.u_numc || this.$route.params.u_numc
        this.chatFind(this.userNumber)
        console.log(this.chat_g)
        console.log(this.userNumber + this.user)
        if (this.user && this.userNumber && this.user != this.userNumber) {
            this.chat_g.add(this.user)
            this.addchatGroup(this.userNumber, this.user)
        }
        
       
    },
    methods: {
        async chatFind(num) {
            try {
                const response = await fetch('http://localhost:5300/chatfid', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        n1: num
                    })
                })
                const result = await response.json();
                if (result.success) {
                    this.chat_g = (result.data)
                    //alert('请求成功')
                    console.log('请求成功')
                }
            } catch {
                alert('请求数据发生错误')
            }
        },
        async addchatGroup(num1, num2) {
            try {
                const response = await fetch('http://localhost:5300/chatgop', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        n1: num1,
                        n2: num2
                    })
                })
                const result = await response.json()
                // if (result.success) {
                //     // this.chat_g=[]  //清空
                //     // this.chatFind(num)
                //     alert('成功')
                // }
            } catch {
                alert('申请聊天错误')
            }
        },
        userHandle(index){
            const num1=this.userNumber
            const num2=this.chat_g[index]
            this.$router.push({
                name:'room',
                query:{r_num1:num1,r_num2:num2}
            })
        },
        manHandle(){
            this.$router.push({
                name:'room',
                query:{r_num1:this.userNumber}
            })
        }
    }
}

</script>
<style scoped>
*{
    margin: 0;
    padding: 0;
}
.chat{
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}
.chat_box{
    width: 60%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    background: rgb(252, 252, 231);
    border-radius: 20px;
}
h3{
    font-size: 3em;
    font-family: '宋体','楷体';
    color: black;
    border-bottom: 1px solid black;
    width: 60%;
}
.box{
    width: 60%;
    border: 1px solid rgb(244, 244, 164);
    background: rgb(255, 255, 236);
    box-shadow: inset; 
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    row-gap: 3em;
    border-radius: 20px;
}
.sys_box{
    margin-top: 3em;
    width: 60%;
    height: 5em;
    border: 1px solid rgb(159, 238, 245);
    background: rgb(222, 247, 255);
    border-radius: 15px;
    display: flex;
    flex-direction: row;
}
.use_box{
    width: 60%;
    height: 5em;
    border: 1px solid rgb(159, 238, 245);
    background: rgb(233, 252, 251);
    border-radius: 15px;
    display: flex;
    flex-direction: row;
    column-gap: 5px;

}
#img_box{
    left: 10px;
    width: 20%;
}
img{
    margin-top: 5px;
    margin-left: 5px;
    width: 80%;
}
#user{
    margin-left: 5px;
    margin-top:10px;
    width: 20%;
}

</style>
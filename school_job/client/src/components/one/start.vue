<template>
    <div class="container">
        <form class="form_sty" @submit.prevent>
            <div class="title_sty">用户登录/注册</div>
            <div class="con_sty">
                <input type="text" v-model="data.userNumber" name="userNumber" placeholder="手机号">
                <input type="password" v-model="data.userPwd" name="userPwd" placeholder="密码">
            </div>
            <div class="sub_sty">
                <button type="button" @click="handleLogin">登录</button>
                <button type="button" @click="handleRegister">注册</button>
            </div>
        </form>
    </div>
</template>
<script>
//import home from './home.vue'
//import { useRouter } from 'vue-router'

export default {

    data() {
        return {
            msg: false,
            data: {
                userNumber: '',
                userPwd: '',
                userName:''
            }
        }
    },
    methods: {
        async handleLogin() {
            try {
                // 验证输入
                if (!this.data.userNumber || !this.data.userPwd) {
                    alert('请输入手机号和密码');
                    return;
                }

                const response = await fetch('http://localhost:5300/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(this.data)
                });

                const result = await response.json();
                if (result.success) {
                    alert('登录成功！');
                    this.$router.push({
                        name: 'home',
                        query: { u_num: this.data.userNumber}  // 假设 userNumber = '123'
                    })
                    // 这里可以跳转到其他页面或保存用户信息
                } else {
                    alert('登录失败：' + result.message);
                }
            } catch (error) {
                console.error('登录错误:', error);
                alert('登录过程中发生错误');
            }
        },

        async handleRegister() {
            try {
                // 验证输入
                if (!this.data.userNumber || !this.data.userPwd) {
                    alert('请输入用户名和密码');
                    return;
                } 
                this.data.userName = this.data.userNumber.slice(-4)
                const response = await fetch('http://localhost:5300/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(this.data)
                });

                const result = await response.json();
                if (result.success) {
                    alert('注册成功！');
                    this.$router.push({
                        name: 'home',
                        query: { u_num: this.data.userNumber }  // 假设 userNumber = '123'
                    })
                    // 清空表单
                    this.data = { userNumber: '', userPwd: '' };
                } else {
                    alert('注册失败：' + result.message);
                }
            } catch (error) {
                console.error('注册错误:', error);
                alert('注册过程中发生错误');
            }
        },

    }

}


</script>
<style>
*{
    margin: 0;
    padding: 0;
}
.container {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    /* 确保容器高度为整个视口高度 */
    width: 100%;
}

.form_sty {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 15px;
    flex-direction: column;
    background-color: hsla(105, 2%, 51%, 0.1);
    height: 500px;
    width: 30%;
    row-gap: 10px;
}

.title_sty {
    color: rgb(83, 184, 225);
    font-size: 40px;
    font-family: '宋体';

}

.con_sty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 50%;
    row-gap: 20px;
}

.sub_sty {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    column-gap: 15px;
}

button {
    background-color: rgb(57, 176, 231);
    color: white;
    font-size: 15px;
    height: 40px;
    width: 70px;
    border-radius: 10px;
    border: none;
}

input {
    width: 65%;
    height: 15%;
    border-radius: 10px;
    border: none;
}
</style>
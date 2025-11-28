<template>
    <div class="container">
        <div class="post_title">
            <button class="ret" @click="retHandle">返回首页</button>
            <div class="title">兼职发布</div>
            <button class="save_btn">保存</button>
        </div>

        <div class="form-container">
            <table>
                <tr>
                    <td>兼职类型</td>
                    <td>
                        <select name="jobstyle" v-model="msg.job_type">
                            <option value="家教">家教</option>
                            <option value="跑腿">跑腿</option>
                            <option value="代课">代课</option>
                            <option value="平面设计/PPT">平面设计/PPT</option>
                            <option value="写稿">写稿</option>
                            <option value="摄影">摄影</option>
                            <option value="编程">编程</option>
                            <option value="零售和餐饮">零售和餐饮</option>
                            <option value="陪玩">陪玩</option>
                            <option value="剪辑">剪辑</option>
                            <option value="在线买卖">在线买卖</option>
                            <option value="其它">其它</option>
                        </select>
                    </td>
                </tr>
                <tr>
                    <td>地点:</td>
                    <td colspan="3">
                        <input class="site_in" v-model="msg.location" type="text" placeholder="线下地点/线上">
                    </td>
                </tr>
                <tr>
                    <td>需要人数</td>
                    <td>
                        <input type="text" placeholder="人数" v-model="msg.person">
                    </td>
                </tr>
                <tr>
                    <td>薪资:</td>
                    <td>
                        <input type="text" placeholder="工资（元）" class="salary-input" v-model="msg.salary">

                    </td>
                    <td> 时间/次数单位:</td>
                    <td>
                        <div class="salary-container">
                            <select name="time" v-model="msg.salary_unit">
                                <option value="次">1次</option>
                                <option value="分">1分</option>
                                <option value="时">1时</option>
                                <option value="天">1天</option>
                                <option value="月">1月</option>
                            </select>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>工作内容</td>
                    <td colspan="3">
                        <textarea name="" id="" class="text_box" placeholder="请详细描述工作内容（150字）"
                            v-model="msg.job_content"></textarea>
                    </td>
                </tr>
                <tr>
                    <td>任职要求</td>
                    <td colspan="3">
                        <textarea name="" id="" class="text_box" placeholder="请描述对应聘者的要求(100字)"
                            v-model="msg.require_info"></textarea>

                    </td>
                </tr>
                <tr>
                    <td>补充描述</td>
                    <td colspan="3">
                        <textarea name="" id="" class="text_box" placeholder="其他需要补充的信息(100字)"
                            v-model="msg.add_info"></textarea>
                    </td>
                </tr>
            </table>

        </div>
        <div class="sub_box">
            <button class="submit-btn" @click="subHandle">提交</button>
        </div>
    </div>

</template>
<script>
export default {
    data() {
        return {
            msg: {
                job_type: '',
                location: '',
                person: '',
                salary: '',
                salary_unit: '',
                job_content: '',
                require_info: '',
                add_info: '',
                userNumber: '',
                userName: '',
                time:''
            }
        }
    },
    mounted() {
        this.msg.userNumber = this.$route.query.u_num1 || this.$route.params.u_num1
        console.log('成功' + this.msg.userNumber)
    },

    methods: {
        retHandle() {
            this.$router.push('/home')
        },
        async subHandle() {
            const now=new Date()
            const month = now.getMonth()  // 0-11
            const monthWithZero = String(month + 1).padStart(2, '0')
            const date = now.getDate()
            const dateWithZero = String(date).padStart(2, '0')
            this.msg.time=monthWithZero+'-'+dateWithZero
            if (this.msg.job_content && this.msg.location && this.msg.person && this.msg.salary && this.msg.salary_unit) {
                if (!this.msg.userName) {
                    this.msg.userName = this.msg.userNumber.slice(-4)
                    // console.log(this.msg.userName)
                }
                //console.log(this.msg.job_type,this.msg.job_content,this.msg.salary_unit)
                try {
                    const response = await fetch('http://localhost:5300/post', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(this.msg)
                    });
                    const result = await response.json();
                    if (result.success) {
                        alert('发布成功！');
                        this.msg = {
                            job_type: '',
                            location: '',
                            person: '',
                            salary: '',
                            salary_unit: '',
                            job_content: '',
                            require_info: '',
                            add_info: '',
                            userNumber: '',
                            userName: '',
                            time:''
                        }
                    } else {
                        alert(result.message);
                    }
                } catch (error) {
                    console.error('发布错误:', error);
                    alert('发布过程中发生错误');
                }
            }
            else {
                alert("除去任职要求和补充描述外，信息不全")
            }
        }
    }
}

</script>
<style scoped>
.container {
    width: 70%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    flex-direction: column;
    background-color: #fff;
}

.post_title {
    width: 70%;
    display: flex;
    flex-direction: row;
    column-gap: 25%;
    justify-content: center;
    align-items: center;
    background-color: #fff;
    padding: 15px 20px;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    margin-bottom: 20px;
}

.title {
    font-size: 25px;
    font-weight: 600;
    color: #2c3e50;
}

button {
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.3s;
}

.site_in {
    height: 35px;
}

.ret {
    background-color: #6ade34;
    color: white;
    width: 100px;
    height: 35px;
    border-radius: 20px;
    border: none;
}

.ret:hover {
    background-color: #abe357;
}

.save_btn {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 80px;
    height: 35px;
    border-radius: 20px;
    background-color: #ffffff;
    color: rgb(17, 17, 17);
    border: 3px solid rgb(52, 240, 83);
}

.save_btn:hover {
    background-color: #9ae891;
}

.form-container {
    width: 70%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #fff;
    border-radius: 10px;
    padding: 25px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

table {
    width: 100%;
    border-collapse: collapse;
}

tr {
    border-bottom: 1px solid #eee;
}

td {
    /* display: flex;
    justify-content: center;
    align-items: center; */
    padding: 15px 10px;
    vertical-align: top;
}

td:first-child {
    width: 120px;
    font-weight: 500;
    color: #2c3e50;
}

select {
    width: 50%;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
    transition: border 0.3s;
}

input[type="text"]:focus,
select:focus {
    border-color: #121516;
    outline: none;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.salary-container {
    display: flex;
    align-items: center;
    width: 150px;
    gap: 10px;
}

.salary-input {
    flex: 1;
    height: 35px;
    display: flex;
    justify-content: center;
    align-items: center;
}

input {
    border: 1px solid black;
}

.sub_box {
    width: 70%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.submit-btn {
    align-items: center;
    justify-content: center;
    display: flex;
    width: 100px;
    padding: 12px;
    background-color: #2ecc71;
    color: white;
    font-size: 16px;
    font-weight: 500;
    margin-top: 20px;
    border-radius: 6px;
}

input {
    bottom: 1px;
}

.submit-btn:hover {
    background-color: #27ae60;
}

.text_box {
    width: 100%;
    height: 150px;
}

@media (max-width: 600px) {
    .post_title {
        flex-direction: column;
        gap: 10px;
    }

    .salary-container {
        flex-direction: column;
        align-items: flex-start;
    }

    .unit-label {
        margin: 5px 0;
    }
}
</style>

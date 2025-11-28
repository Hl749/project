<template>
    <div class="teach_box">
        <div class="title">
            <div class="tit">已发布家教任务</div>
        </div>
        <div class="teach_post">
            <div class="teach_item" v-for="(item, index) in teach_msg" :key="index">
                <div class="teach_p">
                    <div class="teach_img"><img src="../img/one.jpg" alt="头像"></div>
                    <div class="teach_name">{{ item.userName }}</div>
                </div>
                <div class="teach_text">
                    <div class="text">{{ item.job_content }}</div>
                    <div class="teach_c">
                        <div class="per">招聘人数：{{ item.person }}</div>
                        <div class="teach_sa">{{ item.salary }}元/{{ item.salary_unit }}</div>
                    </div>
                </div>
                <div class="star">
                    <button id='btn' @click="starHandle(index)">收藏</button>
                </div>
                <div class="teach_btn">
                    <button id="btn" @click="appealHandle(index)">申请</button>
                </div>
                <div class="sa_btn">
                    <div class="teach_btn"><button id="btn" @click="openHandle(index)">打开</button></div>
                    <div class="teach_time">{{ item.time }}</div>
                </div>
                <div class="show-t" v-if="showif === index">
                    <table>
                        <tr>
                            <td>发起人:     {{ item.userName }}</td>
                            <td><button id="close-btn" @click="closeHandle">关闭</button></td>
                        </tr>
                        <tr>
                            <td>地点:   {{ item.location }}</td>
                        </tr>
                        <tr>
                            <td>需要人数:   {{ item.person }}人</td>
                        </tr>
                        <tr>
                            <td>薪资：{{ item.salary }}元/{{ item.salary_unit }}</td>
                        </tr>
                        <tr>
                            <td>工作内容：</td>
                            <td class="box"><textarea class="text_box" name="" id="">{{ item.job_content }}</textarea></td>
                        </tr>
                        <tr>
                            <td>任职要求：</td>
                            <td class="box"><textarea class="text_box" name="" id="">{{ item.require_info }}</textarea></td>
                        </tr>
                        <tr>
                            <td>补充描述：</td>
                            <td class="box"><textarea class="text_box" name="" id="">{{ item.add_info }}</textarea></td>
                        </tr>
                    </table>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
export default {
    data() {
        return {
            // teach_msg:{
            //     add_info:'',
            //     apply_count:'',
            //     job_content:'',
            //     job_typ:'', 
            //     location:'',
            //     person:'',
            //     require_info:'',
            //     salary:'', 
            //     salary_unit:'', 
            //     status:'',
            //     userName: '',
            //     userNumber: '',
            // }
            teach_msg: [],
            userNumber:'',
            showif:null
        }
    },
    mounted() {
        const rawData = this.$route.query.t_data || this.$route.params.t_data
        this.userNumber=this.$route.query.t_num ||this.$route.params.t_num
        this.teach_msg = JSON.parse(rawData);
        console.log(this.teach_msg)
    },
    methods: {
        openHandle(index) {
            this.showif = index
        },
        closeHandle(){
            this.showif=null
        },
        appealHandle(index){
            this.$router.push({
                name: 'chat',
                query: { t_num:this.userNumber,u_numc: this.teach_msg[index].userNumber}
            })
        }
    }
}
</script>
<style scoped>
* {
    margin: 0;
    padding: 0;
    width: 100%;
}

.teach_box {
    width: 80%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    padding: 4em;
}

.title {
    width: 70%;
    height: 8em;
    background: linear-gradient(rgb(129, 172, 233), rgb(163, 195, 234));
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.tit {
    color: #fefefe;
    font-size: 2em;
    font-family: '宋体', '楷体', '黑体';
    padding: 4em;
}

.teach_post {
    width: 70%;
    height: 50em;
    margin-top: -1em;
    display: flex;
    flex-direction: column;
    align-items: center;
    /* justify-content: center; */
    border-radius: 20px;
    background: rgb(251, 252, 251);
    border: 1px solid rgb(131, 179, 240);
    box-shadow: inset 1em 1em 2em rgb(170, 197, 239), inset -1em -1em 2em rgb(170, 197, 239);

}

.teach_item {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding: 5px;
    width: 65%;
    height: 5em;
    border: 1px solid rgb(127, 127, 127);
    box-shadow: 5px 5px rgb(158, 158, 158);
    border-radius: 15px;
    margin-top: 3em;
    background: rgb(255, 255, 255);

}

.teach_p {
    width: 20%;
    height: 8em;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;

}

.teach_img {
    width: 5em;
    height: 5em;
}

.teach_text {
    width: 60%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
}

.text {
    width: 60%;
    font-size: 1em;
    font-weight: bold;
}

.teach_c {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    color: #747373;
}

.sa_btn {
    width: 20%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
}

.star{
    width: 10%;
    border-radius: 15px;
    margin-right: 1em;
    background-color: yellow;
}
.teach_btn {
    width: 5em;
    border-radius: 15px;
}

.teach_time {
    color: #706f6f;
    text-align: center;
}
.show-t{
    position: absolute;
    margin-top: 0;
    display: flex;
    top:0;
    left: 10em;
    width: 30em;
    height: 65em;
    border-radius: 20px;
    background: #efeeee; 
    
}

table {
    width: 100%;
    border-collapse: collapse;
    display: flex;
    flex-direction: column;
    row-gap: 2em;
}

tr {
    border-bottom: 1px solid #eee;
    display: flex;
    flex-direction: row;
}

td {
    /* display: flex;
    justify-content: center;
    align-items: center; */
    padding: 15px 10px;
    vertical-align: top;
}
.box{
    height: 10em;
}
.text_box {
    width: 30em;
    height: 100%;
}
#close-btn{
    position: relative;
    width: 3em;
    margin-left: 70%;
    border-radius: 100%;
}
</style>
<template>
    <div class="sumstyle">
    <div class="mission">任务</div>
    <div class="condition">完成状态</div>
    <button @click="handEvent" class="box1" :style="buttonstyle">添加任务</button>
    </div>
    <div v-if="showinput">
        <div class="content">
            <input type="text" v-model="newcontent" placeholder="请输入内容" class="taskinput" ref="taskInput">
        
        <div class="buttongroup">
            <button @click="addTask" class="buttonCon">确认</button>
            <button @click="detTask" class="buttonDet">取消</button>            
        </div>
         </div>
    </div>
    <div class="task_list">
        <div class="box2" v-for="(task,index) in tasks" :key="index">
          <div class="task_content">{{ task.text }}</div>
          <div class="finish_level">
                <input type="radio" :name="'status'+index" value="完成">完成
                <input type="radio" :name="'status'+index" value="未完成" checked>未完成
            </div>
            <button class="delete" @click="det_button(index)">删除</button>
        </div>
    </div>
</template>
<script>
    export default{
        data(){
        return{
            showinput:false,
            newcontent:"",
            tasks:[],
        }
    },
    
    methods:{
        handEvent(){
            this.showinput=true
        },
        addTask(){
            if(this.newcontent.trim()){
                this.tasks.push({
                text: this.newcontent,
                status: "未完成"  // 默认状态
        });
            }
            this.newcontent="";
            this.showinput=false;
        },
        detTask(){
            this.newcontent="";
            this.showinput=false;
        },
        det_button(index){
            this.tasks.splice(index, 1); 
        }
    }
    }
</script>
<style>
    .sumstyle{
        width: 100%;
        height: 100%;
        display: flex;
        float:left;
    }
    .mission{
        font-size: 40px;
        width: 40%;
    }
    .condition{
        font-size: 40px;
        width: 40%;
    }
    .box1{
        width: 100px;
        height: 30px;
        display: flex;
        font-size: 20px;
        margin: 10px;
        top: 0;
        border: none;
        background: rgb(199, 235, 158);
    }
    .box2{
         width: 100%;
        height: 100%;
        display: flex;
        float:left;
    }
    .task_content{
        height: 30px;
        width: 40%;
        padding:5px;
        border-bottom: 1px solid rgb(81, 80, 80);
    }
    .finish_level{
        height: 30px;
        width: 40%;
    }
    .delete{
        height: 30px;
        width: 60px;
        border: none;
        background: rgb(178, 178, 233);
        border-radius: 10px;
        font-size: 15px;

    }
</style>
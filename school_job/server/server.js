const http = require('http')
const querystring = require('querystring')
const mysql = require('mysql')
const job=require('./job.js')
const {Server}=require('socket.io')



// 创建数据库连接池（推荐使用连接池而不是单次连接）
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '@Hl20041120',
    database: 'user_one',
    connectionLimit: 10 // 设置连接池大小
})

const server = http.createServer((req, res) => {
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    res.setHeader('Content-Type', 'application/json; charset=utf-8')

    // 处理预检请求
    if (req.method === 'OPTIONS') {
        res.writeHead(200)
        res.end()
        return
    }

    // 登录接口
    if (req.method === 'POST' && req.url === '/login') {
        handleLogin(req, res);
    }
    // 注册接口
    else if (req.method === 'POST' && req.url === '/register') {
        handleRegister(req, res);
    }
    else if (req.method === 'POST' && req.url === '/post') {
        handlePost(req, res);
    }
    else if(job.jobHandle(req,res)){
        
    }
    else {
        res.writeHead(404, {
            'Content-Type': 'application/json; charset=utf-8'
        })
        res.end(JSON.stringify({
            success: false,
            message: '接口不存在'
        }))
    }
})
const io=new Server(server,{
    cors:{
        origin:' http://localhost:5173',
        methods:['GET','POST']
    }  
})
io.on('connection',(socekt)=>{
        socekt.on('group',(msg)=>{
            io.on('group_rv',msg)
        })
    })
// 登录处理函数
function handleLogin(req, res) {
    let postData = '';
    req.on('data', chunk => {
        postData += chunk;
    });

    req.on('end', () => {
        try {
            const formData = JSON.parse(postData);
            const { userNumber, userPwd,userName } = formData;

            if (!userNumber || !userPwd) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    success: false,
                    message: '手机号和密码不能为空'
                }));
            }

            pool.query(
                'SELECT * FROM user_msg WHERE userNumber = ? AND userPwd = ?',
                [userNumber, userPwd],
                (err, results) => {
                    if (err) {
                        console.error('登录查询错误:', err);
                        res.writeHead(500);
                        return res.end(JSON.stringify({
                            success: false,
                            message: '服务器内部错误'
                        }));
                    }

                    if (results.length > 0) {
                        res.end(JSON.stringify({
                            success: true,
                            message: '登录成功',
                            user: results[0]
                        }));
                    } else {
                        res.end(JSON.stringify({
                            success: false,
                            message: '手机号或密码错误'
                        }));
                    }
                }
            );
        } catch (error) {
            res.writeHead(400);
            res.end(JSON.stringify({
                success: false,
                message: '请求数据格式错误'
            }));
        }
    });
}

// 注册处理函数
function handleRegister(req, res) {
    let postData = '';
    req.on('data', chunk => {
        postData += chunk;
    });

    req.on('end', () => {
        try {
            const formData = JSON.parse(postData);
            const { userNumber, userPwd, userName } = formData;

            if (!userNumber || !userPwd) {
                res.writeHead(400);
                return res.end(JSON.stringify({
                    success: false,
                    message: '手机号和密码不能为空'
                }));
            }

            // 首先检查用户是否已存在
            pool.query(
                'SELECT * FROM user_msg WHERE userNumber = ?',
                [userNumber],
                (err, results) => {
                    if (err) {
                        console.error('注册检查错误:', err);
                        res.writeHead(500);
                        return res.end(JSON.stringify({
                            success: false,
                            message: '服务器内部错误'
                        }));
                    }

                    if (results.length > 0) {
                        return res.end(JSON.stringify({
                            success: false,
                            message: '用户名已存在'
                        }));
                    }

                    // 用户不存在，执行注册
                    pool.query(
                        'INSERT INTO user_msg (userNumber, userPwd, userName) VALUES (?, ?,?)',
                        [userNumber, userPwd, userName],
                        (err, results) => {
                            if (err) {
                                console.error('注册插入错误:', err);
                                res.writeHead(500);
                                return res.end(JSON.stringify({
                                    success: false,
                                    message: '注册失败，请稍后重试'
                                }));
                            }

                            res.end(JSON.stringify({
                                success: true,
                                message: '注册成功',
                                userId: results.insertId
                            }));
                        }
                    );
                }
            );
        } catch (error) {
            res.writeHead(400);
            res.end(JSON.stringify({
                success: false,
                message: '请求数据格式错误'
            }));
        }
    });
}
function handlePost(req, res) {
    let postData = '';
    req.on('data', chunk => {
        postData += chunk;
    });
    req.on('end', () => {
        try {
            const formData = JSON.parse(postData);
            const { job_type, location, person, salary, salary_unit, job_content, require_info, add_info, userNumber, userName,time } = formData
            pool.query(
                'insert into job_msg(job_type,location,salary,salary_unit,job_content,require_info,add_info,userNumber,userName,person,time) value(?,?,?,?,?,?,?,?,?,?,?)',
                [job_type, location, salary, salary_unit, job_content, require_info, add_info, userNumber, userName, person,time],
                (err, results) => {
                    if (err) {
                        console.error('发布插入错误:', err);
                        res.writeHead(500);
                        return res.end(JSON.stringify({
                            success: false,
                            message: '发布失败，请稍后重试'
                        }));
                    }
                    res.end(JSON.stringify({
                        success: true,
                        message: '发布成功',
                    }));
                }
            );
        } catch (error) {
            res.writeHead(400);
            res.end(JSON.stringify({
                success: false,
                message: '发布格式错误'
            }));
        }
    });
}

// 优雅关闭
process.on('SIGINT', () => {
    console.log('正在关闭服务器...');
    server.close(() => {
        pool.end();
        console.log('服务器已关闭');
        process.exit(0);
    });
});

server.listen(5300, () => {
    console.log('服务器运行在 http://localhost:5300');
    console.log('可用接口:');
    console.log('POST /login - 用户登录');
    console.log('POST /register - 用户注册');
});
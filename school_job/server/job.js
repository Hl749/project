const mysql = require('mysql');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '@Hl20041120',
    database: 'user_one',
    connectionLimit: 10 // 设置连接池大小
})
let flag = false
const type_list = {
    '/teach': '家教',
    '/run': '跑腿',
    '/replace': '代课',
}
const chat_list = [
    '/chatgop',
    '/chatfid'
]
function jobHandle(req, res) {
    if (req.url in type_list) {
        //console.log('hello')
        typeHandle(req, res)
        return true
    }
    else if (req.url === '/chatfid') {
        chatFind(req, res)
        return true
    }
    else if (req.url === '/chatgop') {
        chatAdd(req, res)
        return true
    }
    // else if(req.url==='/run'){
    //     runHandle(req, res)
    //     return true
    // }

    return false
}
function typeHandle(req, res) {
    //const { job_type, location, person, salary, salary_unit, job_content, require_info, add_info, status, userNumber, userName,apply_count } = Data
    const type_name = type_list[req.url]

    pool.query(
        'select * from job_msg where job_type=? ',
        [type_name],
        (err, results) => {
            if (err) {
                console.log('false1')
                return res.end(JSON.stringify({
                    success: false,
                    message: '查询错误'
                }));
            }
            else {
                //console.log('true1')
                return res.end(JSON.stringify({
                    success: true,
                    data: results
                }));
                //flag=true;
            }
        })
}
function chatFind(req, res) {
    let nid = ''
    req.on('data', chunk => {
        nid = nid + chunk
    })
    req.on('end', () => {
        const f = JSON.parse(nid)
        const { n1 } = f
        pool.query(
            
            'select uid2 from chat_gop where uid1=?',
            [n1],
            (err, results) => {
                if (err) {
                    return res.end(JSON.stringify({
                        success: false,
                    }))
                }
                else {
                    // const data=results.map(row=>({
                    //     uid2:row.uid2
                    // }))
                    console.log(results)

                    return res.end(JSON.stringify({
                        success: true,
                        data: results.map(row => row.uid2)
                    }))
                  
                }
            }
        )

    })
}
function chatAdd(req, res) {
    let m = ''
    req.on('data', chunk => {
        m = m + chunk.toString()
    })
    req.on('end', () => {
        const f = JSON.parse(m)
        const { n1, n2 } = f
        pool.query(
        'insert into chat_gop(uid1,uid2) value(?,?)',
            [n1, n2],
            (err, results) => {
                if (err) {
                    return res.end(JSON.stringify({
                        success: false
                    }))
                }
                else {
                    return res.end(JSON.stringify({
                        success: true
                    }))
                }
            }

    )
})
    
}
module.exports = {
    jobHandle
}
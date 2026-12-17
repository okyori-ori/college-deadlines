const http = require('node:http');
let events = require('./seed.json');
http.createServer(async (req,res) => {
  function send(code,obj) {
    res.writeHead(code, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
    res.end(JSON.stringify(obj));
  }
  try {
    const url = req.url.split('?')[0];
    const method = req.method;
    const match = /^\/events(?:\/(\d+))?$/.exec(url);
    if (!match) return send(404,{error:'Маршрут не найден'});
    const one = !!match[1];
    const event = events.find(x => x.id === Number(match[1]));
    if (one && !event) return send(404,{error:'Событие не найдено'});
    if (method === 'GET') return send(200,one ? event : {items:events});
    return send(405,{error:'Метод не поддерживается'});
  } catch (e) {
    console.error(e.message);
    send(500,{error:'Ошибка сервера'});
  }
}).listen(3187,'127.0.0.1',()=>console.log('http://127.0.0.1:3187/'));

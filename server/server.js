const http = require('node:http');
let events = require('./seed.json');
function save(rows) { events = rows; }
function validDate(value) {
  if (typeof value !== 'string') return false;
  const m = /^(\d{4})-(\d\d)-(\d\d)T([01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(Z|[+-](?:0\d|1[0-3]):[0-5]\d|[+-]14:00)$/.exec(value);
  return !!m && Number.isFinite(Date.parse(value)) &&
    new Date(value.slice(0,10)+'T00:00:00Z').toISOString().slice(0,10) === value.slice(0,10);
}
function validate(body, create) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length)
    return 'Нужен непустой объект JSON';
  const fields = create ? ['title','subject','type','dueAt'] : ['dueAt','status'];
  if (Object.keys(body).some(k => !fields.includes(k))) return 'Недопустимое поле';
  if (create) {
    for (const k of ['title','subject'])
      if (typeof body[k] !== 'string' || !body[k].trim()) return 'Заполните поле '+k;
    if (!['assignment','test','exam'].includes(body.type)) return 'Неизвестный тип события';
  }
  if ((create || 'dueAt' in body) && !validDate(body.dueAt)) return 'Укажите дату и время ISO 8601 с часовым поясом';
  if ('status' in body && !['open','done'].includes(body.status)) return 'Допустимы open и done';
}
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
    if (method !== (one ? 'PATCH' : 'POST')) return send(405,{error:'Метод не поддерживается'});
    let raw = '';
    req.setEncoding('utf8');
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 65536) return send(413,{error:'Тело слишком большое'});
    }
    let body;
    try { body = JSON.parse(raw); } catch { return send(400,{error:'Неверный JSON'}); }
    const error = validate(body,!one);
    if (error) return send(400,{error});
    if (one) {
      const updated = {...events.find(x=>x.id===event.id), ...body};
      save(events.map(x => x.id === event.id ? updated : x));
      return send(200,updated);
    }
    const created = {id:events.at(-1).id+1,title:body.title.trim(),subject:body.subject.trim(),
      type:body.type,dueAt:body.dueAt,status:'open'};
    save([...events,created]);
    send(201,created);
  } catch (e) {
    console.error(e.message);
    send(500,{error:'Ошибка сервера'});
  }
}).listen(3187,'127.0.0.1',()=>console.log('http://127.0.0.1:3187/'));

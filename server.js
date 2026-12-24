const http = require("http");

const PORT = 3000;

const myInfo = [
  { name: "Нарине", group: "БПИ-24-РП-2", course: "Backend" }
];

const timeNow = new Date().toISOString();
const time = [
    { "time": timeNow}
]

const books = [
    {id: 1, title: "Война и мир", autor: "Лев Николавеич Толстой", year: 1867}, 
    {id: 2, title: "Капитанская дочка", autor: "Александр Сергеевич Пушкин", year: 1836}, 
    {id: 3, title: "Судьюа человека", autor: "Михаил Александрович Шолохов", year: 1956}, 
    {id: 4, title: "Отцы и дети", autor: "Иван Сергеевич Тургенев", year: 1862}, 
]

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);
  
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});
    res.end("Сервер работает")
    return;
  }

  if (req.method === "GET" && req.url === "/about") {
    sendJson(res, 200, myInfo);
    return;
  }

  if (req.method === "GET" && req.url === "/api/time") {
    sendJson(res, 200, time);
    return;
  }
  
  if (req.method === "GET" && req.url === "/api/books") {
    sendJson(res, 200, books);
    return;
  }
  
  if (req.method === "POST" && req.url === "/api/echo") {
    let body = ""; /* Коробка, куда мы от нас складываем дополнительную информацию*/

    req.on("data", (chunk) => {
      body += chunk;
    });
    /* chunk - это кусочек сообщение, который мы ходим вместить в body, чтобы вывести*/

    req.on("end", () => {
      /* Попроюуй добвать кусок из body если он есть*/
      try {
        const data = JSON.parse(body);
        sendJson(res, 200, { received: data });
      } catch (err) {
        sendJson(res, 400, { error: "Некорректный JSON" });
      }
      /* А если совсем пусто, то просто выведи это*/
    });

    return;
  }

  sendJson(res, 404, { error: "Маршрут не найден" });
});

server.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});

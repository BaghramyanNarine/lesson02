/* В папке lesson01-practice создайте файл info.js, который выводит 
в консоль:
    ваше имя;
    версию Node.js (process.version);
    текущую дату и время (new Date().toLocaleString("ru-RU"));
    название вашей операционной системы (подсказка: process.platform).
*/
const myName = "Нарине";
console.log(`Привет, ${myName}!`);
console.log("Версия Node.js:", process.version);
console.log("Текущяя дата и время:", new Date().toLocaleString("ru-RU"));
console.log("Название операционной системы:", process.platform);

/* C2. Проект через npm 
Выполните npm init -y в папке lesson01-practice.
В package.json измените поле name на lesson01-practice и добавьте в description краткое описание.
Добавьте в раздел scripts команду "start": "node server.js".
*/
/* Создала файл server.js и добавила код ил лекции*/


/* C3. Свой HTTP-сервер 
Создайте файл server.js на встроенном модуле http (без Express). Порт: 3000. 
Все ответы с данными должны быть в формате JSON, с заголовком 
Content-Type: application/json; charset=utf-8, а в 
консоль сервер должен выводить метод и путь каждого запроса.
*/


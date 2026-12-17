// CS50 Part 1 — жады мұражайы. 1–3 апта.
const c = String.raw;
const WEEKS = [
  { n: 1, name: "Scratch және есептеу ойлау", sub: "алгоритм, биттер, Scratch блоктары" },
  { n: 2, name: "C тіліне кіріспе", sub: "компиляция, типтер, шарттар, циклдар, функциялар" },
  { n: 3, name: "Массивтер және жолдар", sub: "string, argv, шифрлар, мәтін өңдеу" },
  { n: 4, name: "Алгоритмдер", sub: "іздеу, сұрыптау, Big O, рекурсия" },
  { n: 5, name: "Жады", sub: "көрсеткіштер, malloc, стек/heap, файлдар" },
  { n: 6, name: "Деректер құрылымы", sub: "struct, байланысқан тізім, хеш-кесте" }
];
const T1 = [
/* ================= 1 АПТА ================= */
{ id: "w1-algo", w: 1, t: "Алгоритм, псевдокод, абстракция",
  tags: "algorithm алгоритм алгоритмы pseudocode псевдокод абстракция abstraction decomposition декомпозиция есептеу ойлау computational thinking input output кіру шығу телефон кітабы phone book",
  s: "Алгоритм — есепті шешудің қадамдық нұсқауы: кіріс (input) → өңдеу → шығыс (output). Үлкен есепті кішкентай бөліктерге бөліп (декомпозиция), ұсақ детальдарды жасырып (абстракция) шешеміз. Псевдокод — тілге байланбаған, адамша жазылған қадамдар.",
  terms: [["Алгоритм","қадамдық нұсқау, нақты және соңғы (бір мәнді)"],["Псевдокод","код тілінде емес, жай сөзбен жазылған алгоритм"],["Абстракция","күрделі бөлшекті атпен жасырып, жоғары деңгейде ойлау"],["Декомпозиция","есепті ұсақ бөліктерге бөлу"],["Correctness / Design / Style","CS50 бағалайтын 3 қасиет: дұрыс, жақсы құрылған, оқылымды"]],
  code: { l: "txt", c: c`Телефон кітабынан есім іздеу (псевдокод, екілік іздеу):
1  Кітапты ортасынан аш
2  Егер адам ортада тұрса -> табылды
3  Әйтпесе, егер есім алфавит бойынша ертерек -> сол жақ жартысын ал
4  Әйтпесе -> оң жақ жартысын ал
5  1-қадамға оралу (жартысымен)` },
  bad: ["Алгоритмде 'сыйымсыз' қадам қалдыру (мысалы, бос кітап жағдайы) — шеткі жағдайларды (edge cases) ұмытпа.", "Псевдокодты тым ұсақ немесе тым жалпы жазу."],
  rel: ["w4-binary","w1-funcs"] },

{ id: "w1-binary", w: 1, t: "Биттер, екілік жүйе, ASCII, Unicode, RGB",
  tags: "binary бинарный екілік bit бит byte байт ascii unicode utf-8 rgb pixel пиксель 0 1 decimal ондық base-2 emoji эмодзи letters сандар кодтау encoding",
  s: "Компьютер тек 0 және 1 (бит) түсінеді. 8 бит = 1 байт (0…255). Сан 2-нің дәрежелерімен жазылады: 101₂ = 4+0+1 = 5. Әріптер сандармен кодталады: ASCII ('A'=65, 'a'=97, '0'=48), Unicode кез келген тілді, эмодзиді қамтиды (UTF-8). Түс = RGB: қызыл, жасыл, көк әрқайсысы 0–255.",
  terms: [["bit","0 немесе 1, ақпараттың ең кіші бірлігі"],["byte","8 бит, 256 мән (0–255)"],["ASCII","әріп↔сан кестесі: 'A'=65, 'a'=97, '0'=48, ' '=32"],["Unicode","миллиондаған таңбаның жалпы кестесі; UTF-8 — кодтау тәсілі"],["RGB","3 байт = түс: (255,0,0) қызыл"],["n бит","2ⁿ түрлі мән: 3 бит -> 8 сан (0–7)"]],
  code: { l: "txt", c: c`Екілік -> ондық:  1101  = 8 + 4 + 0 + 1 = 13
Ондық -> екілік:  13 = 8+4+1 -> 1101
Разрядтар: 128 64 32 16 8 4 2 1

'A' = 65 = 01000001
'a' = 'A' + 32   (кіші/үлкен әріп арасы 32)
'7' - '0' = 7    (таңба -> сан)` },
  bad: ["'5' (таңба, ASCII 53) пен 5 (сан) бірдей деп ойлау.", "Overflow: 8 битке 256 сыймайды (255 + 1 = 0)."],
  rel: ["w2-overflow","w3-ctype","w5-hex"] },

{ id: "w1-scratch-ui", w: 1, t: "Scratch негіздері: спрайт, блок, сахна",
  tags: "scratch скретч sprite спрайт stage сахна block блок costume костюм sound дыбыс motion looks pen drag drop сүйреу блоктар визуалды",
  s: "Scratch — блоктарды сүйреп құрастыратын визуалды бағдарламалау ортасы. Сахнада спрайттар (кейіпкерлер) әрекет етеді. Әр спрайтқа скрипт жазылады. Блоктар түрлері: Motion (қозғалыс), Looks (көрініс), Sound, Events, Control, Sensing, Operators, Variables, My Blocks.",
  terms: [["Sprite","сахнадағы кейіпкер/объект; өз скрипті бар"],["Stage","фон; өз скрипті бар"],["Costume","спрайттың кескіні (анимация үшін ауыстырылады)"],["Script","бір-біріне жалғанған блоктар тізбегі"],["Coordinates","x: -240…240, y: -180…180, орталық (0,0)"]],
  code: { l: "scratch", c: c`when green flag clicked
go to x: 0 y: 0
say [Сәлем, CS50!] for 2 seconds
repeat 10
  move 10 steps
  next costume` },
  bad: ["Скрипті қате спрайтқа жазу.", "Қозғалыс жылдамдығын 'wait' блогынсыз қою — анимация көрінбей қалады."],
  rel: ["w1-events","w1-loops"] },

{ id: "w1-loops", w: 1, t: "Циклдар: forever, repeat, repeat until",
  tags: "loop цикл циклдар forever repeat until қайталау бесконечный повторить while for итерация iteration",
  s: "Цикл — әрекетті қайталау. Scratch-та: repeat N (N рет), forever (мәңгі), repeat until <шарт> (шарт орындалғанша). Бір әрекетті көшіріп қоймай, циклге ор — код қысқа әрі дұрыс болады.",
  terms: [["forever","шексіз цикл, тоқтатуға болмайды (тек stop)"],["repeat n","нақты рет қайталайды"],["repeat until","шарт ақиқат болғанша қайталайды"],["Iteration","циклдің бір айналымы"]],
  code: { l: "scratch", c: c`forever
  if <touching [Мысық]?> then
    say [Мяу!] for 1 seconds
  end
  move 5 steps
  if on edge, bounce` },
  bad: ["repeat блогында бір ғана әрекетті көшіріп (copy-paste) қою — цикл қолдан.", "repeat until шарты ешқашан ақиқат болмайды -> шексіз цикл."],
  rel: ["w2-loops","w1-cond"] },

{ id: "w1-cond", w: 1, t: "Шарттар: if, if-else",
  tags: "condition шарт условие if else если иначе branch тармақ boolean ақиқат жалған true false сравнение comparison",
  s: "Шарт бағдарламаға шешім қабылдатады: if <шарт> онда {…}, әйтпесе {…}. Бірнеше шарт 'else if' тізбегі арқылы тексеріледі. Шарттың нәтижесі тек true немесе false.",
  terms: [["if","шарт ақиқат болса ғана орындалады"],["if-else","екі жолдың бірі міндетті орындалады"],["Nested if","шарт ішіндегі шарт"],["Branch","бағдарламаның тармақталуы"]],
  code: { l: "scratch", c: c`ask [Жасың нешеде?] and wait
if <(answer) < 18> then
  say [Кәмелетке толмаған]
else
  say [Ересек]
end` },
  bad: ["Шарттарды тізбектеп, бір-біріне қайшы қою (бірінші шарт барлығын ұстап алады).", "Шеткі мәнді ұмыту (< пен ≤ айырмасы)."],
  rel: ["w1-bool","w2-cond"] },

{ id: "w1-vars", w: 1, t: "Айнымалылар (Variables)",
  tags: "variable айнымалы переменная set change score ұпай счет memory жад хранение значение value",
  s: "Айнымалы — мән сақтайтын атаулы жәшік. Scratch-та 'set [score] to 0', 'change [score] by 1'. Бағдарлама ойын ұпайы, таймер, енгізілген жауап сияқты мәндерді айнымалыда ұстайды.",
  terms: [["set","айнымалыға мән тағайындау"],["change by","мәнді өзгерту (+/-)"],["Initialize","басында бастапқы мән беру (set score to 0)"],["answer","ask блогының жауабы сақталатын жүйелік айнымалы"]],
  code: { l: "scratch", c: c`when green flag clicked
set [score] to 0
repeat until <(score) = 10>
  change [score] by 1
end
say (join [Ұпай: ] (score))` },
  bad: ["Бастапқы мән бермеу — алдыңғы ойыннан қалған мән сақталып қалады.", "'for this sprite only' пен 'for all sprites' айырмасын шатастыру."],
  rel: ["w2-types","w2-vars-ops"] },

{ id: "w1-funcs", w: 1, t: "Өз блоктарың (функциялар) — My Blocks",
  tags: "function функция custom block my blocks параметр parameter argument аргумент абстракция abstraction meow мяу reuse қайта қолдану процедура",
  s: "Функция — атымен шақырылатын қайталанатын код үзігі. Scratch-та 'Make a Block'. Параметрлер блокқа сырттан мән береді (мысалы, 'meow n times'). Функция код қайталануын азайтады, оқылымдылықты арттырады.",
  terms: [["Function","атымен аталған код блогы"],["Parameter / argument","функцияға берілетін кіріс мән"],["Abstraction","'қалай істейді' емес, 'не істейді' деп ойлау"],["Reuse","бір рет жазып, көп рет қолдану"]],
  code: { l: "scratch", c: c`define meow (n) times
repeat (n)
  play sound [Meow] until done
  wait 1 seconds

when green flag clicked
meow (3) times` },
  bad: ["Бір кодты 3 жерге көшіру орнына функция жасамау.", "Параметр атын мағынасыз қою (x, y1)."],
  rel: ["w2-func","w1-algo"] },

{ id: "w1-bool", w: 1, t: "Логикалық өрнектер: and, or, not, салыстыру",
  tags: "boolean логика bool and or not және немесе емес logical expression сравнение comparison operator оператор equals тең true false",
  s: "Логикалық өрнек нәтижесі true/false. Салыстыру: <, >, =. Біріктіру: <A> and <B> (екеуі де ақиқат), <A> or <B> (кемінде біреуі), not <A> (қарама-қарсы). Күрделі шартты бөліп жазу оқуды жеңілдетеді.",
  terms: [["and","екі шарт та true болса ғана true"],["or","кемінде біреуі true болса true"],["not","true ↔ false"],["Boolean","тек true/false болатын мән түрі"]],
  code: { l: "scratch", c: c`if <<(x) > 0> and <(x) < 10>> then
  say [x 0 мен 10 аралығында]
end
if <not <touching [edge]?>> then
  move 10 steps
end` },
  bad: ["'0 < x < 10' деп жазу — қосарлы салыстыру жоқ, екі шартқа бөліп 'and' қосу керек.", "or мен and-ті шатастыру."],
  rel: ["w2-cond","w1-cond"] },

{ id: "w1-events", w: 1, t: "Оқиғалар, broadcast және ағындар (threads)",
  tags: "event оқиға событие broadcast хабар сообщение thread ағын поток parallel параллель when green flag key pressed клавиша ойын game сигнал",
  s: "Оқиға — бағдарламаға әсер ететін сигнал: жасыл жалауша, пернені басу, спрайтты басу. 'broadcast' блогы бір спрайттан басқасына хабар жібереді. Бір уақытта бірнеше скрипт жарыса жұмыс істей алады (threads) — бұл Scratch-та автоматты.",
  terms: [["Event","бағдарламаны іске қосатын сигнал"],["broadcast / when I receive","спрайттар арасындағы хабарлама"],["Thread","параллель орындалатын скрипт"],["Hat block","скриптті бастайтын блок (when …)"]],
  code: { l: "scratch", c: c`// Спрайт 1
when [space] key pressed
broadcast [секіру]

// Спрайт 2
when I receive [секіру]
change y by 50
wait 0.3 seconds
change y by -50` },
  bad: ["Бір айнымалыны бірнеше параллель скриптте өзгерту — күтпеген нәтиже (race).", "broadcast атын қате жазу — ештеңе болмайды."],
  rel: ["w1-scratch-ui"] },

/* ================= 2 АПТА ================= */
{ id: "w2-compile", w: 2, t: "Компиляция: source code -> machine code, clang, make",
  tags: "compile компиляция компилятор compiler clang make gcc source code machine code preprocess assemble link linker нәтиже ./hello исходный код машинный код терминал terminal command line cd ls mkdir",
  s: "C — компиляцияланатын тіл: сен жазған source code-ты компьютер тікелей түсінбейді, оны машиналық кодқа (0 мен 1) аударатын компилятор (clang) керек. CS50-да: 'make hello' (компиляциялау) және './hello' (іске қосу). Компиляция 4 кезеңнен тұрады: preprocessing, compiling, assembling, linking.",
  terms: [["Compiler","жоғары деңгейлі кодты машиналық кодқа аударады (clang)"],["Preprocessing","#include жолдарын ауыстырады (кітапхана кодын қосады)"],["Compiling","C -> assembly"],["Assembling","assembly -> 0 және 1"],["Linking","өз кодың + кітапхана кодтары = бір орындалатын файл"],["make","clang-ты дұрыс жалаулармен шақырады"],["Terminal","cd, ls, mkdir, rm, cp, mv командалары"]],
  code: { l: "sh", c: c`code hello.c        # файл ашу/жасау
make hello          # компиляциялау
./hello             # іске қосу
clang -o hello hello.c -lcs50   # қолмен компиляция, -l = кітапхана
ls  cd  mkdir  rm  cp  mv       # негізгі терминал командалары` },
  bad: ["'./' жазбау: 'hello' орнына './hello' (ағымдағы қалтадан іске қосу).", "Код өзгерген соң қайта make жасамау — ескі нұсқа жұмыс істей береді.", "'make hello.c' деп .c қосып жазу — қате, тек 'make hello'."],
  rel: ["w2-hello","w2-debug"] },

{ id: "w2-hello", w: 2, t: "Hello, world: #include, main, printf",
  tags: "hello world main printf include stdio.h stdio standard input output \\n newline жол ауыстыру int main(void) return 0 semicolon нүктелі үтір бірінші бағдарлама",
  s: "C бағдарламасы main функциясынан басталады. printf — экранға шығару; format жолының ішінде \\n жаңа жолға өтеді. #include <stdio.h> printf-ті қолдануға рұқсат береді. Әр нұсқау ';' -мен аяқталады.",
  terms: [["main","бағдарламаның кіру нүктесі"],["#include","басқа файлдың (кітапхананың) мазмұнын қосады"],["printf","форматталған шығару"],["\\n","жаңа жол таңбасы"],["return 0","main сәтті аяқталды дегенді білдіреді"]],
  code: { l: "c", c: c`#include <stdio.h>

int main(void)
{
    printf("hello, world\n");
}` },
  bad: ["Нүктелі үтірді (;) ұмыту — ең жиі қате.", "\\n жазбау — шығыс келесі промптпен жабысып қалады.", "stdio.h қоспау: 'implicitly declaring function printf'."],
  rel: ["w2-compile","w2-types"] },

{ id: "w2-syntax", w: 2, t: "C синтаксисі: бір беттік шпаргалка",
  tags: "syntax синтаксис c тілі язык си грамматика основы негіздері basics cheat sheet шпаргалка жазылу ережелері правила структура программы бағдарлама құрылымы semicolon нүктелі үтір braces фигурные скобки жақшалар comment комментарий түсініктеме case sensitive регистр statement оператор expression өрнек block блок scratch to c",
  s: "C бағдарламасының ережелері: (1) әр нұсқау ';' -мен аяқталады; (2) блоктар { } ішінде; (3) шарт пен цикл шарттары ( ) ішінде; (4) түсініктеме: // бір жол немесе /* … */; (5) әріп регистрі маңызды: Main ≠ main; (6) айнымалыны қолданбас бұрын типімен жариялау керек: тип аты = мән; (7) бағдарлама main функциясынан басталады; (8) кітапханалар #include арқылы қосылады. Scratch блоктарының бәрінің C-де баламасы бар: say -> printf, repeat -> for, forever -> while (true), if -> if.",
  terms: [["; (нүктелі үтір)","әр нұсқаудың соңы; if/for/while тақырыбынан кейін ҚОЙЫЛМАЙДЫ"],["{ }","блок: функцияның, шарттың, циклдың денесі"],["( )","функция аргументтері, шарт, приведение типов"],["// және /* */","түсініктеме (компилятор елемейді)"],["тип аты = мән;","айнымалы жариялау: int n = 5;"],["#include <…>","кітапхананы қосу (stdio.h, cs50.h, string.h…)"],["== және =","салыстыру және меншіктеу"],["'a' және \"a\"","таңба (char) және жол (string)"]],
  code: { l: "c", c: c`#include <cs50.h>               // кітапханалар
#include <stdio.h>

int square(int x);              // прототип

int main(void)                  // бағдарлама осы жерден басталады
{
    int n = get_int("n: ");     // айнымалы: тип аты = мән;
    string name = "CS50";       // жол — қос тырнақ
    char c = 'A';               // таңба — жалғыз тырнақ

    if (n > 0 && n < 10)        // шарт: ( ) ішінде, соңында ; ЖОҚ
    {
        printf("кіші\n");
    }
    else if (n == 10)           // == салыстыру
    {
        printf("он\n");
    }
    else
    {
        printf("үлкен\n");
    }

    for (int i = 0; i < 3; i++) // Scratch: repeat 3
    {
        printf("%s %c %i\n", name, c, i);
    }

    while (true)                // Scratch: forever
    {
        break;                  // циклдан шығу
    }

    printf("%i\n", square(n));
    return 0;
}

int square(int x)
{
    return x * x;
}` },
  bad: ["';' ұмыту: 'expected ;' қатесі.", "if (…); немесе for (…); — соңына ';' қою, блок шартқа қатыссыз орындалады.", "{ } жұбын жаппау: 'expected }' — жақшалар санын тексер.", "Жолды жалғыз тырнақпен жазу: 'hello' қате, \"hello\" дұрыс.", "Айнымалыны жарияламай қолдану: 'use of undeclared identifier'.", "Main немесе Printf деп бас әріппен жазу — C регистрді ажыратады."],
  rel: ["w2-hello","w2-types","w2-cond","w2-loops","w2-func"] },

{ id: "w2-types", w: 2, t: "Деректер типтері және printf форматтары",
  tags: "type тип data types int float double char bool string long printf format specifier %d %i %f %c %s %li %lld %p размер size sizeof байт bytes format спецификатор",
  s: "Әр айнымалының типі бар: int (бүтін, 4 байт, ±2 млрд), long (8 байт), float (нақты сан, 4 байт), double (дәлірек нақты, 8 байт), char (1 таңба, 1 байт), bool (true/false, <stdbool.h>), string (CS50: char* — мәтін). printf-те әр типтің өз форматы бар.",
  terms: [["int","бүтін сан, 4 байт: %i / %d"],["float / double","нақты сан: %f"],["char","бір таңба 'a' (апострофпен), 1 байт: %c"],["string","мәтін \"abc\" (қос тырнақпен): %s"],["long","үлкен бүтін: %li"],["bool","true/false (stdbool.h немесе cs50.h)"],["sizeof","типтің байт көлемі"]],
  code: { l: "c", c: c`int   n = 5;       printf("%i\n", n);
float x = 3.14f;    printf("%f\n", x);      // 3.140000
printf("%.2f\n", x);                         // 3.14
char  c = 'A';      printf("%c %i\n", c, c); // A 65
string s = "hi";    printf("%s\n", s);
printf("%lu\n", sizeof(int));                // 4` },
  bad: ["Жолды (string) 'қос' емес 'жалғыз' тырнақпен жазу: 'hello' — қате.", "%d-ге float беру, форматтар мен аргумент санының сәйкессіздігі.", "char мен string-ті шатастыру: 'a' ≠ \"a\"."],
  rel: ["w2-vars-ops","w3-strings","w1-binary"] },

{ id: "w2-vars-ops", w: 2, t: "Айнымалылар мен операторлар: +, -, *, /, %, ++",
  tags: "variable айнымалы operator оператор arithmetic modulo mod % remainder қалдық integer division бүтін бөлу truncation кесу ++ -- += -= *= type cast casting (float) приведение типов",
  s: "Айнымалы жариялау: int x = 5;. Операторлар: + - * / және % (бөлгеннен қалған қалдық). Екі int бөлінсе нәтиже де int (бөлшек кесіледі): 1/2 = 0. Нақты нәтиже үшін біреуін float-қа айналдыру: (float) a / b. Қысқа жазу: x += 1, x++.",
  terms: [["%","модуль: 7 % 3 = 1; жұп/тақ тексеру, циклдік есептер"],["Integer division","int / int = int; 5/2 = 2"],["Type cast","(float) x — типті уақытша өзгерту"],["x++","x = x + 1"],["+=, -=, *=","қысқа жазу: x += 3"]],
  code: { l: "c", c: c`int a = 7, b = 2;
printf("%i\n", a / b);          // 3   (кесілді)
printf("%f\n", (float) a / b);  // 3.500000
printf("%i\n", a % b);          // 1
if (a % 2 == 0) printf("жұп\n");

int x = 5;
x++;        // 6
x *= 2;     // 12` },
  bad: ["Бүтін бөлуде бөлшек күту: 1/3 = 0, (float) cast бөлуден БҰРЫН жасалуы керек.", "'=' (меншіктеу) пен '==' (салыстыру) шатастыру.", "% тек бүтін сандар үшін."],
  rel: ["w2-overflow","w2-cond"] },

{ id: "w2-overflow", w: 2, t: "Integer overflow және float дәлсіздігі",
  tags: "overflow переполнение truncation кесу precision дәлдік float imprecision 0.1 INT_MAX y2k boeing 2147483647 double long unsigned limits шектеу дәлсіздік",
  s: "Тип шектеулі: int ең көбі ≈ 2 147 483 647; одан асса 'айналып' теріс сан болады (overflow). Нақты сандар (float/double) екілік жүйеде дәл сақталмайды: 0.1 шамамен ғана сақталады. Сондықтан float-ты == арқылы салыстыруға болмайды.",
  terms: [["Overflow","мән типтің сыйымдылығынан асып, 'айналып кетуі'"],["Imprecision","float шектеулі бит -> дәл емес бөлшек"],["INT_MAX","int-тің ең үлкен мәні (limits.h)"],["Y2K","жылды 2 санмен сақтау қатесі (классикалық мысал)"],["unsigned","тек оң сандар -> екі есе кең диапазон"]],
  code: { l: "c", c: c`int n = 2147483647;
n = n + 1;                 // overflow -> -2147483648

printf("%.20f\n", 0.1);    // 0.10000000149011611938 (float)
double d = 0.1 + 0.2;
if (d == 0.3) { }          // ЖАЛҒАН! Дәлсіздік
// дұрысы: if (fabs(d - 0.3) < 1e-9)` },
  bad: ["Факториал/ықтималдық есептерінде int жеткілікті деп ойлау — long немесе double керек.", "float-ты == -мен салыстыру."],
  rel: ["w1-binary","w2-types"] },

{ id: "w2-cond", w: 2, t: "Шарттар: if, else if, else, switch, ?:",
  tags: "condition шарт условие if else if switch case break default ternary ?: логикалық && || ! and or not == != <= >= comparison салыстыру short-circuit",
  s: "if (шарт) {…} else if (шарт) {…} else {…}. Салыстыру: == != < > <= >=. Логика: && (және), || (немесе), ! (емес). Бір айнымалыны көп мәнмен тексеру үшін switch ыңғайлы (әр case соңында break). Тернарлық: шарт ? a : b.",
  terms: [["&&","және (екеуі де true)"],["||","немесе"],["!","теріске шығару"],["switch / case / break","көп таңдау; break болмаса келесі case-ке 'құлайды'"],["?:","қысқа if-else өрнегі"]],
  code: { l: "c", c: c`int x = get_int("x: ");
if (x < 0)           printf("теріс\n");
else if (x == 0)     printf("нөл\n");
else                 printf("оң\n");

if (x >= 10 && x <= 20) printf("10..20\n");   // 10 <= x <= 20 деп жазуға болмайды

printf("%s\n", x % 2 == 0 ? "жұп" : "тақ");` },
  bad: ["if (x = 5) — меншіктеу, салыстыру емес (== керек).", "switch-те break ұмыту.", "'else if' орнына бірнеше бөлек if -> бірнеше блок орындалуы мүмкін."],
  rel: ["w1-cond","w2-loops"] },

{ id: "w2-loops", w: 2, t: "Циклдар: while, for, do-while",
  tags: "loop цикл while for do while do-while break continue counter санауыш i++ infinite бесконечный шексіз iteration итерация nested вложенный қосарлы",
  s: "while (шарт) — шарт true болғанша; for (i=0; i<n; i++) — белгілі рет; do { } while (шарт) — кемінде бір рет орындалады (пайдаланушыдан дұрыс енгізу алғанша сұрауға тамаша). break — циклдан шығу, continue — келесі айналымға өту. CS50-да санау әдетте 0-ден басталады.",
  terms: [["for","инициализация; шарт; қадам"],["while","алдымен шарт тексеріледі"],["do-while","алдымен орындалады, содан кейін шарт тексеріледі"],["break / continue","циклды үзу / келесі айналымға өту"],["Off-by-one","шекті бір-ге қате алу (< пен <=)"]],
  code: { l: "c", c: c`for (int i = 0; i < 3; i++)
{
    printf("meow\n");
}

int n;
do
{
    n = get_int("Size: ");
}
while (n < 1);       // 1-ден кіші болса қайта сұрайды` },
  bad: ["Off-by-one: i <= n орнына i < n (немесе керісінше).", "Шексіз цикл: айнымалы өзгермейді (i++ ұмыттың).", "for-дың соңына ';' қою: for (...); { } — цикл бос орындалады."],
  rel: ["w1-loops","w2-mario","w3-arrays"] },

{ id: "w2-func", w: 2, t: "Функциялар: прототип, return, void, scope",
  tags: "function функция prototype прототип return void parameter параметр argument аргумент scope область видимости local global локал main declaration декларация call шақыру",
  s: "Функция: қайтару_типі аты(параметрлер) { … return …; }. Егер ештеңе қайтармаса — void. C кодты жоғарыдан төмен оқиды, сондықтан функция шақырылмас бұрын жарияланған (прототип) болуы керек немесе main-нен жоғары жазылуы тиіс. Айнымалы тек өз {…} блогында көрінеді (scope).",
  terms: [["Prototype","функцияның алдын ала жариялануы: int add(int a, int b);"],["return","мән қайтарып, функцияны аяқтайды"],["void","ештеңе қайтармайды / параметрсіз"],["Scope","айнымалының көріну аймағы"],["Pass by value","функцияға мәннің көшірмесі беріледі"]],
  code: { l: "c", c: c`#include <stdio.h>

int square(int n);              // прототип

int main(void)
{
    printf("%i\n", square(5));  // 25
}

int square(int n)
{
    return n * n;
}` },
  bad: ["Прототипсіз төменде жазылған функцияны шақыру.", "int қайтаруы тиіс функцияда return ұмыту.", "Функция ішінде int-ті өзгертіп, сыртқы айнымалы өзгереді деп ойлау (көшірме өзгереді; pointer керек)."],
  rel: ["w1-funcs","w5-swap"] },

{ id: "w2-cs50lib", w: 2, t: "CS50 кітапханасы: get_int, get_string, get_float",
  tags: "cs50.h cs50 library кітапхана get_int get_string get_float get_char get_long get_double input енгізу scanf string typedef",
  s: "cs50.h — оқуға арналған көмекші кітапхана: get_int(\"сұрақ\"), get_string, get_float, get_char, get_long. Дұрыс емес енгізсе қайта сұрайды. Ол string деп char* типіне ат берген. Нағыз C-де енгізу scanf-пен жасалады (қауіпті, жады өзің басқарасың).",
  terms: [["get_int","бүтін сан сұрайды, қате болса қайталайды"],["get_string","жол оқиды (жадыны автоматты бөледі)"],["string","cs50.h-тағы char* -тың лақап аты"],["scanf","нағыз C енгізу функциясы"]],
  code: { l: "c", c: c`#include <cs50.h>
#include <stdio.h>

int main(void)
{
    string name = get_string("Атың кім? ");
    int age = get_int("Жасың? ");
    printf("%s, %i жас\n", name, age);
}` },
  bad: ["#include <cs50.h> қоспау.", "Компиляцияда -lcs50 жоқ (make мұны өзі істейді).", "get_int-ке мәтін енгізіп, бағдарлама құлайды деп ойлау — ол қайта сұрайды."],
  rel: ["w2-types","w5-strings-ptr"] },

{ id: "w2-debug", w: 2, t: "Debugging: printf, debug50, rubber duck",
  tags: "debug debugging қатені іздеу отладка bug қате error warning ескерту breakpoint debug50 printf rubber duck резиновая утка help50 style50 check50 submit50 compile error segmentation fault",
  s: "Қатені табу тәсілдері: (1) printf-пен мәндерді шығару; (2) debug50 — breakpoint қойып, қадамдап жүру, айнымалыларды көру; (3) rubber duck — кодты дауыстап түсіндіру; (4) help50 — компилятор қатесін түсіндіреді; (5) check50 — дұрыстық тексеру, style50 — стиль.",
  terms: [["Breakpoint","орындау тоқтайтын жол"],["debug50","CS50 визуалды отладчигі"],["Step over / into","келесі жолға өту / функция ішіне кіру"],["check50 / style50 / help50","тексеру / стиль / қатені түсіндіру"],["Rubber duck","мәселені басқаға (үйрекке) түсіндіру арқылы шешу"]],
  code: { l: "sh", c: c`help50 make hello      # компилятор қатесін түсіндіру
debug50 ./hello         # breakpoint-пен қадамдап жүру
check50 cs50/problems/2024/x/hello
style50 hello.c` },
  bad: ["Қате хабарламасының ЕҢ БІРІНШІ жолын оқымай, соңғысына қарау.", "Бірден көп өзгеріс жасау — қай өзгеріс көмектескенін білмейсің.", "Test жасамау: шеткі жағдайлар (0, бос жол, ең үлкен мән)."],
  rel: ["w2-compile","w5-valgrind"] },

{ id: "w2-mario", w: 2, t: "Мысал: пирамида салу (қосарлы цикл)",
  tags: "mario pyramid пирамида nested loop қосарлы цикл вложенные циклы hash # grid сетка draw рисование row column жол баған height биіктік",
  s: "Қосарлы цикл: сыртқы цикл — жолдар, ішкі цикл — сол жолдағы таңбалар. Пирамида үшін i-ші жолда бос орындар (n - i - 1) және '#' таңбалары (i + 1).",
  terms: [["Nested loop","цикл ішіндегі цикл"],["Row / column","жол / баған"],["Do-while validation","биіктік 1-ден кіші болса қайта сұрау"]],
  code: { l: "c", c: c`int n;
do { n = get_int("Height: "); } while (n < 1);

for (int row = 0; row < n; row++)
{
    for (int s = 0; s < n - row - 1; s++) printf(" ");
    for (int h = 0; h < row + 1; h++)     printf("#");
    printf("\n");
}` },
  bad: ["Жолдың соңында \\n қоймау.", "Бос орындар санын n - row емес, n - row - 1 деп алу керек (off-by-one).", "Сыртқы мен ішкі цикл айнымалысына бір ат беру (i, i)."],
  rel: ["w2-loops"] },

/* ================= 3 АПТА ================= */
{ id: "w3-arrays", w: 3, t: "Массивтер (arrays)",
  tags: "array массив тізбек index индекс element элемент int arr[] size өлшем length ұзындық zero-based 0 index out of bounds шек сыртында sizeof average орташа",
  s: "Массив — бірдей типті мәндердің жадыдағы қатар орналасқан тізбегі: int scores[3] = {72, 73, 33};. Индекс 0-ден басталады, соңғы элемент индексі n-1. Массивтің ұзындығын C өзі есте сақтамайды — өзің бөлек айнымалыда ұстайсың. Шекарадан шығу (scores[3]) — жад қатесі.",
  terms: [["Index","элемент нөмірі, 0-ден басталады"],["Element","массивтің бір мәні"],["Size","элемент саны; C сақтамайды"],["Out of bounds","индекс 0…n-1 аралығынан шығу -> segfault/ақау"],["Contiguous","жадыда қатар орналасқан"]],
  code: { l: "c", c: c`const int N = 3;
int scores[N];
scores[0] = 72; scores[1] = 73; scores[2] = 33;

float sum = 0;
for (int i = 0; i < N; i++) sum += scores[i];
printf("Average: %.1f\n", sum / N);

int counts[26] = {0};    // әріптерді санау: counts[c - 'a']++` },
  bad: ["scores[N] — шекарадан бір артық (off-by-one).", "Массивті басқа массивке '=' арқылы көшіру — жұмыс істемейді (цикл керек).", "Массивке бастапқы мән бермеу — қоқыс (garbage) мәндер."],
  rel: ["w3-strings","w3-array-func","w4-linear"] },

{ id: "w3-array-func", w: 3, t: "Массивті функцияға беру (pass by reference)",
  tags: "array function массив функция pass by reference по ссылке pass by value көшірме param int arr[] length size параметр өзгерту modify",
  s: "int, float сияқты қарапайым типтер функцияға көшірме болып беріледі. Ал массив — көшірілмейді: функция массивтің өзін (бастапқы адресін) алады. Сондықтан функция ішінде массивті өзгертсең, түпнұсқа өзгереді. Ұзындықты бөлек параметр етіп беру керек.",
  terms: [["Pass by value","мәннің көшірмесі"],["Pass by reference","түпнұсқаға сілтеме (массивтерде солай)"],["Length parameter","ұзындықты бөлек беру"]],
  code: { l: "c", c: c`void reset(int arr[], int n)
{
    for (int i = 0; i < n; i++) arr[i] = 0;   // түпнұсқа өзгереді
}

int main(void)
{
    int a[3] = {1, 2, 3};
    reset(a, 3);          // a = {0, 0, 0}
}` },
  bad: ["Функция ішінде sizeof(arr) -> массив емес, көрсеткіш өлшемі шығады; ұзындықты өзің бер.", "Түпнұсқаны өзгертпеймін деп ойлап, массивті бұзып алу."],
  rel: ["w3-arrays","w5-pointers","w2-func"] },

{ id: "w3-strings", w: 3, t: "Жолдар (strings) және '\\0' белгісі",
  tags: "string жол строка char array null terminator \\0 NUL strlen length ұзындық s[i] character таңба text мәтін end of string нөл символ жолдың соңы",
  s: "Жол — char массиві, соңында міндетті түрде '\\0' (NUL) таңбасы тұрады. \"hi\" жадыда: 'h' 'i' '\\0' (3 байт). Жолдың таңбаларына s[0], s[1]… арқылы қол жеткізуге болады. strlen('\\0'-ға дейінгі) ұзындықты береді (string.h).",
  terms: [["'\\0'","NUL, жолдың аяқталғанын білдіретін таңба (мәні 0)"],["strlen","'\\0'-ға дейінгі таңба саны (өзін қоспағанда)"],["s[i]","i-ші таңба"],["char vs string","'a' бір таңба, \"a\" — екі байт ('a','\\0')"]],
  code: { l: "c", c: c`#include <string.h>
string s = get_string("s: ");

// strlen-ді циклде әр айналымда шақырмау:
for (int i = 0, n = strlen(s); i < n; i++)
{
    printf("%c\n", s[i]);
}` },
  bad: ["Циклде strlen(s)-ті әр рет шақыру — баяу (n алдын ала сақта).", "Жолды == -мен салыстыру (адрестерді салыстырады) -> strcmp керек.", "Өз char массивіне '\\0' қоюды ұмыту."],
  rel: ["w3-string-h","w3-ctype","w5-strings-ptr"] },

{ id: "w3-ctype", w: 3, t: "Таңбалар: ctype.h, ASCII арифметикасы",
  tags: "ctype.h isalpha isdigit isupper islower isalnum isspace ispunct toupper tolower char arithmetic ascii 'a' 'A' 26 modulo таңба әріп сан тексеру letter digit",
  s: "ctype.h-та таңбаны тексеретін функциялар: isalpha, isdigit, isupper, islower, isalnum, isspace, ispunct; түрлендіру: toupper, tolower. Таңба — шын мәнінде сан, сондықтан 'c - 'a'' әріптің реттік нөмірін (0–25) береді, ал 'a' + 3 = 'd'.",
  terms: [["isalpha(c)","әріп пе?"],["isdigit(c)","цифр ма?"],["toupper / tolower","регистрді ауыстыру"],["c - 'a'","әріптің индексі 0…25"],["'0'…'9'","c - '0' = цифрдың мәні"]],
  code: { l: "c", c: c`#include <ctype.h>

char c = 'g';
int idx = c - 'a';                 // 6
char next = 'a' + (idx + 1) % 26;  // 'h'

if (isupper(c)) { /* 'A'..'Z' */ }
int digit = '7' - '0';             // 7` },
  bad: ["Тек әріптерді өзгертіп, цифрлар мен тыныс белгілерін түзету (isalpha тексерісін ұмыту).", "Үлкен және кіші әріптерге бөлек база ('A' / 'a') қолданбау.", "isalpha-ға шығыс 0/1 емес, нөлге тең емес мән қайтарады — тек 'if' ішінде қолдан."],
  rel: ["w3-caesar","w3-subst","w1-binary"] },

{ id: "w3-string-h", w: 3, t: "string.h: strlen, strcmp, strcpy, strcat",
  tags: "string.h strlen strcmp strcpy strcat strncpy compare салыстыру сравнение жолдарды copy көшіру concatenate біріктіру strstr atoi atof стандарттық библиотека stdlib",
  s: "Жолдарды == -мен салыстыруға болмайды (ол адрестерді салыстырады). strcmp(a, b) 0 қайтарса, жолдар тең. strcpy жолды көшіреді (қабылдаушыда орын жеткілікті болуы керек). atoi (stdlib.h) жолды int-ке айналдырады.",
  terms: [["strlen(s)","ұзындық"],["strcmp(a,b)","0: тең; <0: a < b; >0: a > b (алфавит бойынша)"],["strcpy(dst, src)","src-ті dst-ға көшіру ('\\0'-ды қоса)"],["strcat","жолдың соңына жалғау"],["atoi","\"123\" -> 123 (stdlib.h)"]],
  code: { l: "c", c: c`#include <string.h>
#include <stdlib.h>

if (strcmp(a, b) == 0) printf("тең\n");   // a == b ЕМЕС!

char buf[20];
strcpy(buf, "cs50");
int n = atoi("42");     // 42` },
  bad: ["if (s == \"yes\") — жұмыс істемейді, strcmp қолдан.", "strcpy-ге аз орын (buffer overflow).", "strcmp нәтижесін 'true' деп алу: теңдік = 0."],
  rel: ["w3-strings","w5-copy","w5-pointers"] },

{ id: "w3-argv", w: 3, t: "Командалық жол аргументтері: argc, argv",
  tags: "argc argv command line argument аргумент командная строка main int main(int argc, char *argv[]) arg count vector key кілт ./caesar 13 atoi parameter",
  s: "main(int argc, string argv[]) арқылы бағдарламаға іске қосқанда аргумент береміз: ./caesar 13 -> argc = 2, argv[0] = \"./caesar\", argv[1] = \"13\". argv-тің барлық элементтері жол, сондықтан санға айналдыру (atoi) қажет. Қате пайдалануда әдетте return 1 және usage хабарламасы.",
  terms: [["argc","аргументтер саны (бағдарлама атын қоса)"],["argv[0]","бағдарламаның аты"],["argv[1]","бірінші аргумент (жол!)"],["Usage message","дұрыс қолдануды көрсететін хабар"]],
  code: { l: "c", c: c`int main(int argc, string argv[])
{
    if (argc != 2)
    {
        printf("Usage: ./caesar key\n");
        return 1;
    }
    int key = atoi(argv[1]);   // "13" -> 13
    printf("key = %i\n", key);
    return 0;
}` },
  bad: ["argv[1]-ді тексермей алу (argc == 1 болса -> құлайды).", "argv[1] сан деп ойлау, isdigit тексерусіз енгізіс.", "argc санына бағдарлама атын қоспау (арг. 1 болса argc = 2)."],
  rel: ["w3-exit","w3-caesar","w3-string-h"] },

{ id: "w3-exit", w: 3, t: "Exit code: return 0 және return 1",
  tags: "exit status exit code return 0 return 1 error қате успех success main завершение echo $? шығу коды failure",
  s: "main-нің қайтарған мәні — бағдарламаның шығу коды. 0 — сәтті, нөлден өзге (мысалы 1) — қате. Терминалда 'echo $?' соңғы бағдарламаның кодын көрсетеді. Дұрыс емес енгізуде бағдарламаны return 1 арқылы дереу тоқтат.",
  terms: [["Exit status","0 — OK, ≠0 — қате"],["return 1","қатемен тоқтау"],["echo $?","шығу кодын көру"]],
  code: { l: "c", c: c`if (argc != 2)
{
    printf("Usage: ./prog key\n");
    return 1;     // қатемен шығу
}
...
return 0;         // сәтті` },
  bad: ["Қате болса да 0 қайтару — check50 өтпейді.", "main ішінде 'return 1' жазып, ал шығуды void функцияда істеуге тырысу (exit(1) керек)."],
  rel: ["w3-argv"] },

{ id: "w3-caesar", w: 3, t: "Үлгі шешім: Caesar шифры",
  tags: "caesar цезарь шифр cipher encrypt шифрлау ciphertext plaintext key кілт rotate ./caesar mod 26 solved есеп шешім практика практикалық",
  s: "Әр әріпті алфавит бойынша k орынға жылжыту: c' = (c - base + k) % 26 + base, мұндағы base — 'A' немесе 'a'. Әріп емес таңбалар өзгермейді. Кілт — командалық жолдағы сан.",
  terms: [["Plaintext / ciphertext","ашық мәтін / шифрланған мәтін"],["Key","жылжыту шамасы k"],["Формула","(c - base + k) % 26 + base"],["Регистр сақталады","'A' және 'a' үшін бөлек base"]],
  code: { l: "c", c: c`char rotate(char c, int k)
{
    if (isupper(c)) return (c - 'A' + k) % 26 + 'A';
    if (islower(c)) return (c - 'a' + k) % 26 + 'a';
    return c;            // әріп емес -> өзгермейді
}

// main: key = atoi(argv[1]); әр таңбаны rotate(plain[i], key)` },
  bad: ["Цифр емес кілтті (мысалы 'abc') тексермеу -> usage + return 1.", "k үлкен болса (мысалы 100) '% 26' қажет, ол формулада бар.", "Тыныс белгілері мен бос орындарды шифрлап жіберу."],
  rel: ["w3-ctype","w3-argv","w3-subst"] },

{ id: "w3-subst", w: 3, t: "Үлгі шешім: Substitution шифры",
  tags: "substitution алмастыру шифр cipher 26 key кілт alphabet алфавит duplicate қайталану unique validation check solved практика есеп argv",
  s: "Кілт — 26 әріптен тұратын жол: i-ші әріп алфавиттің i-ші әрпінің орнын алмастырады. Кілтті тексеру: ұзындығы 26, барлығы әріп, қайталанбайды (counts[26] массивімен). Шифрлау: key[c - 'a'] үлкен/кіші әріпті сақтап.",
  terms: [["Key validation","ұзындық=26, тек әріп, қайталану жоқ"],["Lookup","key[c - 'a'] — алмастыру"],["Case","регистрді сақтау (toupper/tolower)"]],
  code: { l: "c", c: c`bool valid(string key)
{
    if (strlen(key) != 26) return false;
    int seen[26] = {0};
    for (int i = 0; i < 26; i++)
    {
        if (!isalpha(key[i])) return false;
        int k = toupper(key[i]) - 'A';
        if (seen[k]++) return false;      // қайталанды
    }
    return true;
}

char sub(char c, string key)
{
    if (isupper(c)) return toupper(key[c - 'A']);
    if (islower(c)) return tolower(key[c - 'a']);
    return c;
}` },
  bad: ["Регистрді ескермей, кілт әріптерін 'a'..'z' ретінде ғана қабылдау.", "Қайталануды тексермеу.", "Кілт ұзындығын тексермей, key[25]-ге қол жеткізу."],
  rel: ["w3-caesar","w3-arrays","w3-argv"] },

{ id: "w3-readability", w: 3, t: "Үлгі шешім: Readability (Coleman-Liau)",
  tags: "readability coleman liau index grade level деңгей letters words sentences әріптер сөздер сөйлемдер formula 0.0588 L 0.296 S 15.8 round solved практика есеп оқылымдылық",
  s: "Мәтін үшін: әріп (letters), сөз (words = бос орындар + 1), сөйлем (sentences = '.', '!', '?') санайсың. L = әріптер/сөздер·100, S = сөйлемдер/сөздер·100. Индекс = 0.0588·L − 0.296·S − 15.8, ең жақын бүтінге дөңгелектеп, <1 болса 'Before Grade 1', ≥16 болса 'Grade 16+'.",
  terms: [["L","100 сөзге орта әріп саны"],["S","100 сөзге орта сөйлем саны"],["Индекс","0.0588*L - 0.296*S - 15.8"],["round","math.h, нәтижені дөңгелектеу"],["float cast","(float) letters / words * 100"]],
  code: { l: "c", c: c`int letters = 0, words = 1, sentences = 0;
for (int i = 0, n = strlen(text); i < n; i++)
{
    if (isalpha(text[i])) letters++;
    else if (text[i] == ' ') words++;
    else if (text[i]=='.' || text[i]=='!' || text[i]=='?') sentences++;
}
float L = (float) letters / words * 100;
float S = (float) sentences / words * 100;
int grade = round(0.0588 * L - 0.296 * S - 15.8);` },
  bad: ["Бүтін бөлу: letters / words = 0 болып қалады -> (float) cast.", "words-ты 0-ден бастау (дұрысы 1, не бос орын саны + 1).", "-lm жалауын ұмыту (math.h round үшін; make мұны өзі қосады)."],
  rel: ["w2-vars-ops","w3-ctype","w3-strings"] },

{ id: "w3-scrabble", w: 3, t: "Үлгі шешім: Scrabble ұпайы",
  tags: "scrabble ұпай points score letter values POINTS array [1,3,3,2,1,4...] compare winner player 1 player 2 tie draw solved практика есеп",
  s: "26 әріптің ұпайы массивте (POINTS): 'a'=1, 'b'=3, 'c'=3, 'd'=2… Сөздің ұпайы — әр әріптің POINTS[c - 'a'] қосындысы (әріп емес таңба өткізіледі, регистр ескерілмейді). Екі ойыншыны салыстырып жеңімпазды (немесе тең) шығару.",
  terms: [["POINTS[26]","әріп-ұпай кестесі"],["Индекс","tolower(c) - 'a'"],["Ties","тең ұпай -> Tie!"]],
  code: { l: "c", c: c`int POINTS[] = {1,3,3,2,1,4,2,4,1,8,5,1,3,1,1,3,10,1,1,1,1,4,4,8,4,10};

int score(string word)
{
    int s = 0;
    for (int i = 0, n = strlen(word); i < n; i++)
        if (isalpha(word[i]))
            s += POINTS[tolower(word[i]) - 'a'];
    return s;
}` },
  bad: ["Әріп емес таңба үшін POINTS-тан тыс индекс алу.", "Бас әріпті tolower-сіз пайдалану: 'A' - 'a' теріс индекс береді."],
  rel: ["w3-arrays","w3-ctype"] },

{ id: "w3-rle", w: 3, t: "Үлгі шешім: RLE (Run-Length Encoding) пакері",
  tags: "rle run length encoding compression сығу сжатие packer пакер aaabb -> a3b2 counter санауыш consecutive қатар тұрған қайталану solved практика есеп",
  s: "Қатар тұрған бірдей таңбаларды 'таңба + саны' түрінде жазып сығу: 'aaabcc' -> 'a3b1c2'. Алгоритм: ағымдағы таңбаны және санауышты ұста; келесі таңба басқа болса — нәтижеге жаз да, санауышты 1-ге қайта орнат. Соңғы топты ұмытпа.",
  terms: [["Run","бірдей таңбалардың үздіксіз тізбегі"],["Counter","ағымдағы тізбек ұзындығы"],["Flush","цикл соңында соңғы топты жазу"]],
  code: { l: "c", c: c`int i = 0, n = strlen(s);
while (i < n)
{
    int j = i;
    while (j < n && s[j] == s[i]) j++;     // топ соңы
    printf("%c%i", s[i], j - i);
    i = j;
}
printf("\n");        // 'aaabcc' -> a3b1c2` },
  bad: ["Соңғы топты жазбай қалдыру.", "Санауышты қайта 1-ге орнатпау (0-ге емес).", "Бос жолды өңдемеу."],
  rel: ["w3-strings","w2-loops"] },
];

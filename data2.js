// CS50 Part 1 — 4–6 апта.
const T2 = [
/* ================= 4 АПТА ================= */
{ id: "w4-bigo", w: 4, t: "Big O, Ω, Θ: алгоритм жылдамдығы",
  tags: "big o notation асимптотика complexity күрделілік сложность time complexity уақыт space жад O(n) O(log n) O(1) O(n^2) O(n log n) omega theta running time worst case best case жылдамдық efficiency",
  s: "Big O — деректер көлемі n өскенде алгоритм қадамдарының қалай өсетінін көрсетеді (ең нашар жағдай, worst case). Ω (омега) — ең жақсы жағдай. Θ — екеуі тең болғанда. Тұрақты көбейткіштер мен кіші мүшелер тасталады: n²+n -> O(n²). Тәртіп (жылдамнан баяуға): O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).",
  terms: [["O(1)","тұрақты: массив индексі, хеш-кесте (орта есеппен)"],["O(log n)","жартылап азайту: екілік іздеу"],["O(n)","сызықтық: линейный іздеу"],["O(n log n)","merge sort, жақсы сұрыптау"],["O(n²)","bubble, selection sort"],["Ω","ең жақсы жағдай (төменгі шек)"],["Θ","Ω мен O бірдей болғанда"]],
  code: { l: "txt", c: c`Алгоритм        Ең нашар O     Ең жақсы Ω
Linear search   O(n)           Ω(1)
Binary search   O(log n)       Ω(1)
Bubble sort     O(n²)          Ω(n)
Selection sort  O(n²)          Ω(n²)
Merge sort      O(n log n)     Ω(n log n)

n = 1 000 000:  log n ≈ 20,  n log n ≈ 20 млн,  n² = 10¹²` },
  bad: ["Big O нақты секунд емес, өсу қарқыны екенін ұмыту.", "Тұрақты көбейткішті есепке алу (O(2n) -> O(n)).", "Ω мен O шатастыру."],
  rel: ["w4-linear","w4-binary","w4-bubble","w4-merge"] },

{ id: "w4-linear", w: 4, t: "Сызықтық іздеу (Linear search)",
  tags: "linear search линейный поиск сызықтық іздеу sequential find табу array жол по порядку O(n) unsorted сұрыпталмаған",
  s: "Массивтің әр элементін бастан соңына дейін тексереміз. Деректер сұрыпталмаған болса да жұмыс істейді. Ең нашар жағдайда барлық n элемент тексеріледі: O(n); ең жақсы — бірінші элемент табылса: Ω(1).",
  terms: [["O(n)","ең нашар жағдайда n қадам"],["Ω(1)","ең жақсы жағдайда 1 қадам"],["Сұрыптау қажет емес","бұл — артықшылығы"]],
  code: { l: "c", c: c`int linear_search(int arr[], int n, int target)
{
    for (int i = 0; i < n; i++)
        if (arr[i] == target) return i;   // табылды: индекс
    return -1;                            // табылмады
}` },
  bad: ["Табылмаған жағдайда -1 қайтармай, соңғы индексті қайтару.", "Циклдан шықпай, барлығын ақырына дейін қарау."],
  rel: ["w4-binary","w4-bigo","w3-arrays"] },

{ id: "w4-binary", w: 4, t: "Екілік іздеу (Binary search)",
  tags: "binary search бинарный поиск екілік іздеу log n sorted сұрыпталған divide and conquer middle орта low high mid left right бөліп жеңу phone book телефон кітабы recursive итеративті solved практика есеп",
  s: "ТЕК сұрыпталған массивте жұмыс істейді. Әр қадамда ортаңғы элементті алып, іздеген мәнмен салыстырамыз: тең болса — таптық, кіші болса — сол жартысын, үлкен болса — оң жартысын қараймыз. Әр қадам іздеу аймағын екі есе азайтады: O(log n). Миллион элементке ≈ 20 қадам.",
  terms: [["Сұрыпталған болуы міндетті","әйтпесе нәтиже қате"],["low / high / mid","аймақ шектері және орта: mid = low + (high - low) / 2"],["O(log n)","әр қадам n-ді екіге бөледі"],["Divide & conquer","бөліп жеңу"]],
  code: { l: "c", c: c`int binary_search(int arr[], int n, int target)
{
    int low = 0, high = n - 1;
    while (low <= high)
    {
        int mid = low + (high - low) / 2;   // overflow-дан қорғайды
        if (arr[mid] == target)      return mid;
        else if (arr[mid] < target)  low  = mid + 1;
        else                         high = mid - 1;
    }
    return -1;
}` },
  bad: ["Сұрыпталмаған массивте қолдану.", "low <= high орнына low < high — бір элемент қалса жіберіп алады.", "mid + 1 / mid - 1 орнына mid қою -> шексіз цикл.", "(low + high) / 2 — өте үлкен санда overflow."],
  rel: ["w4-linear","w4-recursion","w4-bigo","w1-algo"] },

{ id: "w4-bubble", w: 4, t: "Bubble sort (көпіршікті сұрыптау)",
  tags: "bubble sort пузырьковая сортировка көпіршік сұрыптау swap ауыстыру adjacent көрші compare O(n^2) sorting sort stable quadratic",
  s: "Көрші екі элементті салыстырып, дұрыс емес ретте тұрса, орындарын ауыстырамыз. Әр өтуден кейін ең үлкен элемент соңына 'қалқып' шығады. Ауысу болмаса — массив сұрыпталған, тоқтауға болады. Ең нашар: O(n²), ең жақсы (бұрыннан сұрыпталған): Ω(n).",
  terms: [["Swap","екі элементтің орнын ауыстыру (уақытша айнымалы керек)"],["Pass","массив бойынша бір өту"],["Early exit","ауысу болмаса, тоқтау -> Ω(n)"],["O(n²)","ішкі цикл ішіндегі сыртқы цикл"]],
  code: { l: "c", c: c`void bubble_sort(int a[], int n)
{
    for (int pass = 0; pass < n - 1; pass++)
    {
        bool swapped = false;
        for (int i = 0; i < n - 1 - pass; i++)
            if (a[i] > a[i + 1])
            {
                int tmp = a[i]; a[i] = a[i + 1]; a[i + 1] = tmp;
                swapped = true;
            }
        if (!swapped) break;
    }
}` },
  bad: ["a[i + 1] шекарадан шығу (i < n - 1 болуы керек).", "Swap-та уақытша айнымалысыз екі мәнді жоғалту.", "Early exit жоқ -> бәрі O(n²)."],
  rel: ["w4-selection","w4-merge","w5-swap","w4-bigo"] },

{ id: "w4-selection", w: 4, t: "Selection sort (таңдап сұрыптау)",
  tags: "selection sort сортировка выбором таңдау сұрыптау minimum ең кіші find min swap O(n^2) sorting sort",
  s: "Әр қадамда сұрыпталмаған бөліктен ең кіші элементті тауып, оны сол бөліктің басына қоямыз. Сұрыпталған бөлік солдан өседі. Әрқашан O(n²) (Ω(n²) де) — өйткені минимумды табу үшін әр қадамда қарау керек.",
  terms: [["Min index","ең кіші элементтің индексі"],["Sorted prefix","сол жақтағы сұрыпталған бөлік"],["Θ(n²)","жақсы да, нашар да жағдайда бірдей"]],
  code: { l: "c", c: c`void selection_sort(int a[], int n)
{
    for (int i = 0; i < n - 1; i++)
    {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[min]) min = j;
        int tmp = a[i]; a[i] = a[min]; a[min] = tmp;
    }
}` },
  bad: ["min-ді i емес 0-ден бастау.", "Swap-ты ішкі цикл ішінде жасау — артық және қате."],
  rel: ["w4-bubble","w4-merge","w4-bigo"] },

{ id: "w4-merge", w: 4, t: "Merge sort (біріктіріп сұрыптау)",
  tags: "merge sort сортировка слиянием біріктіру сұрыптау recursion рекурсия divide conquer O(n log n) half жартысы merge two sorted arrays екі сұрыпталған массивті біріктіру fast жылдам",
  s: "Массивті екіге бөл, әрқайсысын рекурсивті сұрыпта, содан кейін екі сұрыпталған жартыны бір сұрыпталған массивке біріктір (merge). Тереңдік log n, әр деңгейде n жұмыс: O(n log n). Қосымша жад керек (O(n)).",
  terms: [["Рекурсия","өзін шақыратын функция"],["Base case","1 элементті массив — сұрыпталған"],["Merge","екі сұрыпталған тізімнің ең кіші басын қайта-қайта алу"],["O(n log n)","log n деңгей × n жұмыс"]],
  code: { l: "c", c: c`// Псевдокод:
// merge_sort(a, left, right):
//   if left >= right: return           // base case
//   mid = (left + right) / 2
//   merge_sort(a, left, mid)
//   merge_sort(a, mid + 1, right)
//   merge(a, left, mid, right)

void merge(int a[], int l, int m, int r, int tmp[])
{
    int i = l, j = m + 1, k = l;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    for (k = l; k <= r; k++) a[k] = tmp[k];
}` },
  bad: ["Base case-сіз рекурсия -> стек толады.", "Merge кезінде қалған элементтерді көшіруді ұмыту.", "Қосымша жадты есепке алмау."],
  rel: ["w4-recursion","w4-bubble","w4-bigo","w4-compare"] },

{ id: "w4-recursion", w: 4, t: "Рекурсия: base case және recursive case",
  tags: "recursion рекурсия recursive base case recursive case stack frame call stack factorial факториал fibonacci фибоначчи collatz stack overflow өзін шақыру sum pyramid",
  s: "Рекурсия — функция өзін кішірек есеппен қайта шақырады. Әр рекурсияда екі бөлік болуы шарт: (1) base case — тоқтайтын жағдай; (2) recursive case — кішірейген есепті өзін шақырып шешу. Әр шақыру стекте орын алады; base case жоқ болса — stack overflow.",
  terms: [["Base case","рекурсияны тоқтататын ең қарапайым жағдай"],["Recursive case","функция өзін шақыратын жағдай"],["Call stack","шақырулар стегі: әр шақыру өз кадрын алады"],["Stack overflow","тым терең рекурсия -> жад таусылады"]],
  code: { l: "c", c: c`int factorial(int n)
{
    if (n <= 1) return 1;            // base case
    return n * factorial(n - 1);     // recursive case
}
// factorial(4) = 4 * 3 * 2 * 1 = 24

int fib(int n)
{
    if (n < 2) return n;
    return fib(n - 1) + fib(n - 2);  // баяу: O(2^n)
}

void draw(int n)                     // пирамида
{
    if (n <= 0) return;
    draw(n - 1);
    for (int i = 0; i < n; i++) printf("#");
    printf("\n");
}` },
  bad: ["Base case ұмыту -> шексіз рекурсия.", "Есепті кішірейтпеу (factorial(n) өзін factorial(n)-мен шақырады).", "Фибоначчиді наивті рекурсиямен үлкен n үшін есептеу — өте баяу."],
  rel: ["w4-merge","w4-binary","w4-bigo"] },

{ id: "w4-compare", w: 4, t: "Сұрыптау алгоритмдерін салыстыру (шпаргалка)",
  tags: "compare салыстыру comparison sort sorting алгоритмы cheat sheet шпаргалка сравнение O(n^2) O(n log n) stable жад memory таңдау қайсысын when to use",
  s: "Кіші деректерде және оқу үшін — bubble/selection (қарапайым). Үлкен деректерде — merge sort (O(n log n)). Бұрыннан тізім сұрыпталған болса — bubble (early exit) жылдам. Selection әрқашан баяу. Іздеу үшін: сұрыпталмаған болса linear, сұрыпталған болса binary.",
  terms: [["Стабильді сұрыптау","тең элементтердің реті сақталады"],["In-place","қосымша жадсыз сұрыптау"],["Сұрыптау + binary","бір рет сұрыпта, содан кейін көп іздеу"]],
  code: { l: "txt", c: c`              Ең жақсы     Ең нашар     Қосымша жад
bubble        Ω(n)         O(n²)        O(1)
selection     Ω(n²)        O(n²)        O(1)
merge         Ω(n log n)   O(n log n)   O(n)

Іздеу:   linear O(n)  (сұрыптау қажет емес)
         binary O(log n) (сұрыпталған болу керек)` },
  bad: ["Бір рет іздеу үшін алдымен сұрыптау (n log n > n) — тиімсіз."],
  rel: ["w4-bubble","w4-selection","w4-merge","w4-linear","w4-binary"] },

/* ================= 5 АПТА ================= */
{ id: "w5-hex", w: 5, t: "Hexadecimal (16-лық жүйе)",
  tags: "hex hexadecimal шестнадцатеричная on алты 16 base-16 0x ff ffff color цвет address адрес 0-9 a-f nibble байт memory addresses 0x7ffc rgb #ff0000",
  s: "Hex — 16 таңбалы жүйе: 0–9 және A–F (A=10 … F=15). Бір hex таңба = 4 бит, екі hex таңба = 1 байт (00–FF = 0–255). Жад адрестері және түстер (#FF0000) hex-пен жазылады. '0x' префиксі — 'бұл hex' белгісі.",
  terms: [["0x","hex сан префиксі"],["FF","255 = 15·16 + 15"],["1 hex таңба","4 бит (nibble)"],["2 hex таңба","1 байт"]],
  code: { l: "txt", c: c`0x2F = 2*16 + 15 = 47
0xFF = 255      0x10 = 16
#FF0000 = қызыл (R=FF, G=00, B=00)
printf("%p", ptr)  -> 0x7ffe4c3a9b2c  (адрес)` },
  bad: ["Hex пен ондық санды шатастыру (0x10 ≠ 10).", "Бір байтты 2 емес 1 hex таңбамен жазу."],
  rel: ["w1-binary","w5-pointers"] },

{ id: "w5-pointers", w: 5, t: "Көрсеткіштер (Pointers): & және *",
  tags: "pointer указатель көрсеткіш address адрес & * dereference разыменование int *p ptr ampersand asterisk memory address жад адресі pointer variable NULL %p getting address",
  s: "Көрсеткіш — басқа айнымалының жадыдағы адресін сақтайтын айнымалы. &x — x-тің адресін береді. int *p = &x; — p x-ті 'көрсетеді'. *p — p көрсеткен жердегі мәнді оқу/жазу (dereference). Жадыдағы әр байттың өз адресі бар; көрсеткіш көлемі 8 байт (64-бит жүйеде).",
  terms: [["&x","x-тің адресі"],["int *p","int-ке көрсеткіш жариялау"],["*p","p көрсеткен мән (dereference)"],["NULL","ешқайда көрсетпейтін көрсеткіш (0)"],["%p","адресті printf-пен шығару"]],
  code: { l: "c", c: c`int x = 50;
int *p = &x;          // p -> x адресі

printf("%p\n", p);    // 0x7ffe...
printf("%i\n", *p);   // 50
*p = 60;              // x енді 60

int *q = NULL;        // ештеңеге көрсетпейді` },
  bad: ["int* a, b; — тек a көрсеткіш, b int! (int *a, *b)", "NULL көрсеткішті dereference жасау -> segmentation fault.", "Инициализацияланбаған көрсеткішті қолдану (қоқыс адрес)."],
  rel: ["w5-strings-ptr","w5-ptr-arith","w5-malloc","w5-swap"] },

{ id: "w5-strings-ptr", w: 5, t: "string = char * : жол шын мәнінде көрсеткіш",
  tags: "string char* pointer to char жол көрсеткіш cs50 string typedef first character address of first char s[0] &s[0] == strcmp address compare адрестер",
  s: "CS50-дағы 'string' шын мәнінде char * — жолдың БІРІНШІ таңбасының адресі. s[i] — ол адрестен i байт ілгерідегі таңба. Сондықтан екі жолды == -мен салыстыру адрестерді салыстырады, ал string a = b тек адресті көшіреді (жол көшірілмейді).",
  terms: [["char *","таңбаға көрсеткіш = string"],["s[0]","бірінші таңба; s = &s[0]"],["Адрес салыстыру","a == b адрестерді тексереді"],["Alias","екі айнымалы бір жолға көрсетеді"]],
  code: { l: "c", c: c`char *s = "HI!";
printf("%c\n", *s);        // H
printf("%c\n", *(s + 1));  // I   (s[1] деп бірдей)
printf("%s\n", s);         // HI!

string a = get_string("a: ");
string b = a;              // көшірме ЕМЕС, бір жолға екі көрсеткіш
b[0] = toupper(b[0]);      // a да өзгереді!` },
  bad: ["string b = a; -ны жолдың көшірмесі деп санау.", "Жолды == -мен салыстыру.", "Тұрақты жолды ('literal') өзгертуге тырысу."],
  rel: ["w5-pointers","w5-copy","w3-string-h"] },

{ id: "w5-ptr-arith", w: 5, t: "Көрсеткіш арифметикасы",
  tags: "pointer arithmetic указателей арифметика p+1 p++ *(p+i) array name pointer first element adress массив жолы көрсеткіш type size sizeof stride",
  s: "p + 1 келесі ЭЛЕМЕНТКЕ ауысады (байт емес): int * болса +4 байт, char * болса +1 байт. a[i] мен *(a + i) — бірдей. Массив атауы — оның бірінші элементіне көрсеткіш.",
  terms: [["p + n","n элемент ілгері (n·sizeof(тип) байт)"],["a[i]","*(a + i)"],["Array name","&a[0] -ге тең"]],
  code: { l: "c", c: c`int a[3] = {10, 20, 30};
int *p = a;                // = &a[0]
printf("%i\n", *p);        // 10
printf("%i\n", *(p + 2));  // 30 = a[2]
p++;                       // p енді a[1]-ге көрсетеді` },
  bad: ["Массив соңынан өту (p + n) -> шекарадан шығу.", "p + 1 байтқа ауысады деп ойлау."],
  rel: ["w5-pointers","w3-arrays"] },

{ id: "w5-malloc", w: 5, t: "Динамикалық жад: malloc, free, realloc",
  tags: "malloc free realloc calloc dynamic memory динамическая память heap куча жад бөлу allocate stdlib.h NULL check sizeof memory leak сыздыру size bytes new динамикалық",
  s: "malloc(n) — heap-тан n байт жад сұрайды және оның адресін қайтарады (жад жоқ болса NULL). Қолданып болған соң free(p) ЕТУ керек, әйтпесе memory leak. Жадты бір-ақ рет босат. Көлемді sizeof-пен есепте: malloc(n * sizeof(int)).",
  terms: [["malloc","жад бөлу, көрсеткіш қайтарады"],["free","жадты қайтару"],["realloc","бөлінген жад көлемін өзгерту"],["Memory leak","free жасалмаған жад"],["Double free","бір жадты екі рет босату — қате"]],
  code: { l: "c", c: c`#include <stdlib.h>

int *a = malloc(3 * sizeof(int));
if (a == NULL) return 1;        // әрқашан тексер!
a[0] = 1; a[1] = 2; a[2] = 3;

// Көлемді үлкейту:
int *tmp = realloc(a, 4 * sizeof(int));
if (tmp == NULL) { free(a); return 1; }
a = tmp;

free(a);                        // босату` },
  bad: ["malloc нәтижесін NULL-ға тексермеу.", "free ұмыту -> memory leak.", "free-ден кейін көрсеткішті қолдану (use after free).", "Жолға malloc(strlen(s)) — '\\0' үшін +1 керек.", "realloc нәтижесін тікелей a-ға меншіктеу: сәтсіз болса, ескі жадқа сілтемені жоғалтасың."],
  rel: ["w5-valgrind","w5-layout","w5-copy","w6-dynarray"] },

{ id: "w5-layout", w: 5, t: "Жад құрылымы: stack, heap, global",
  tags: "memory layout stack heap стек куча machine code globals text segment call stack frame stack overflow heap overflow жад аймақтары стекте heap-та local variable",
  s: "Бағдарлама жады аймақтарға бөлінеді (төменнен жоғары): machine code (text), globals, heap (malloc — төменнен жоғары өседі), stack (функция шақырулары, локал айнымалылар — жоғарыдан төмен өседі). Heap пен stack бір-біріне қарсы өседі; тым көп болса — overflow.",
  terms: [["Stack","функция шақырулары мен локал айнымалылар; автоматты босайды"],["Heap","malloc жады; өзің босатасың"],["Globals","функциядан тыс айнымалылар"],["Text","компиляцияланған код"],["Stack frame","әр функция шақырудың жад блогы"]],
  code: { l: "txt", c: c`жоғарғы адрес   +---------------+
                | stack   (↓)   |  локал айнымалылар, шақырулар
                |      ...      |
                | heap    (↑)   |  malloc
                | globals       |
төменгі адрес   | machine code  |
                +---------------+` },
  bad: ["Локал айнымалыға көрсеткішті функциядан қайтару (функция аяқталған соң стек жоғалады).", "Өте үлкен локал массив жасау -> stack overflow."],
  rel: ["w5-malloc","w4-recursion","w5-pointers"] },

{ id: "w5-valgrind", w: 5, t: "Valgrind: жад қателерін табу",
  tags: "valgrind memory leak жад қателері leak check invalid read write heap summary definitely lost segmentation fault segfault утечка памяти debug memcheck --leak-check=full",
  s: "Valgrind бағдарламаны іске қосып, жадпен жұмыстың қателерін тауып береді: босатылмаған жад (leak), шекарадан тыс оқу/жазу, инициализацияланбаған мән. Қолдану: valgrind ./программа. Қате: 'Invalid write of size 4' — шекарадан жазу.",
  terms: [["Memory leak","malloc жасалды, free жасалмады"],["Invalid read/write","шекарадан тыс жад"],["definitely lost","босатылмаған, қол жетпейтін жад"],["Segmentation fault","рұқсат жоқ жадқа қол жеткізу"]],
  code: { l: "sh", c: c`valgrind ./speller
valgrind --leak-check=full ./program   # толық leak есебі
# Нәтиже: 'All heap blocks were freed -- no leaks are possible'` },
  bad: ["Valgrind есебінің ең бірінші қатесінен бастамау.", "free-ден кейін көрсеткішті NULL етпей, қайта қолдану."],
  rel: ["w5-malloc","w2-debug"] },

{ id: "w5-swap", w: 5, t: "swap: көрсеткіштермен екі мәнді ауыстыру",
  tags: "swap ауыстыру обмен pass by reference pointer function void swap(int *a, int *b) temp уақытша көшірме value кері көрсеткіш reference scope",
  s: "swap(int a, int b) түпнұсқаны өзгертпейді — C көшірме жібереді. Функция сыртқы айнымалыны өзгертуі үшін оған адрес (көрсеткіш) беру керек: swap(&x, &y), ал ішінде *a, *b.",
  terms: [["Pass by value","көшірме беріледі"],["Pass by pointer","адрес беріледі -> түпнұсқаны өзгертуге болады"],["tmp","уақытша айнымалы"]],
  code: { l: "c", c: c`void swap(int *a, int *b)
{
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int x = 1, y = 2;
swap(&x, &y);       // x = 2, y = 1` },
  bad: ["swap(int a, int b) — көшірмелерді ғана ауыстырады.", "tmp-сыз: *a = *b; *b = *a; — екі рет бірдей мән."],
  rel: ["w5-pointers","w2-func","w4-bubble"] },

{ id: "w5-copy", w: 5, t: "Жолды дұрыс көшіру (malloc + strcpy)",
  tags: "copy көшіру копирование string copy strcpy malloc strlen +1 free hello capitalize alias shallow deep copy жолды көшіру null terminator",
  s: "Жолдың нағыз көшірмесін алу үшін: жаңа жад бөл (strlen(s) + 1 байт — '\\0' үшін), содан кейін strcpy немесе цикл арқылы көшір. string t = s; — көшірме емес, тек екінші көрсеткіш.",
  terms: [["Deep copy","нағыз көшірме"],["+1","'\\0' үшін байт"],["strcpy(dst, src)","көшіру"],["free(t)","көшіріліп біткен жолды босату"]],
  code: { l: "c", c: c`char *s = get_string("s: ");
char *t = malloc(strlen(s) + 1);
if (t == NULL) return 1;
strcpy(t, s);               // нағыз көшірме
t[0] = toupper(t[0]);       // s өзгермейді
printf("%s %s\n", s, t);
free(t);` },
  bad: ["malloc(strlen(s)) — '\\0' үшін +1 жоқ.", "free ұмыту.", "NULL тексермеу (get_string NULL қайтаруы мүмкін)."],
  rel: ["w5-malloc","w5-strings-ptr","w3-string-h"] },

{ id: "w5-garbage", w: 5, t: "Garbage values, segfault және buffer overflow",
  tags: "garbage value қоқыс segmentation fault segfault buffer overflow stack smashing uninitialized инициализация out of bounds null pointer dereference access violation память",
  s: "Инициализацияланбаған айнымалы — жадтағы ескі 'қоқыс' мәнді қабылдайды. Segmentation fault — рұқсат жоқ жадты оқу/жазу (көбіне NULL dereference немесе шекарадан шығу). Buffer overflow — буфер шегінен тыс жазу, көрші жадты бұзады (қауіпсіздік қатері).",
  terms: [["Garbage value","бастапқы мәнсіз айнымалының кездейсоқ мәні"],["Segfault","рұқсатсыз жад -> құлау"],["Buffer overflow","массивтен тыс жазу"],["Initialize","әрқашан бастапқы мән бер"]],
  code: { l: "c", c: c`int x;                  // garbage!
int y = 0;                // дұрыс

int a[3];
a[3] = 5;                 // buffer overflow (индекс 0..2)

int *p = NULL;
*p = 1;                   // segfault` },
  bad: ["Көрсеткішті жариялап, malloc-сыз *p-ге жазу.", "Массив шегін тексермеу."],
  rel: ["w3-arrays","w5-pointers","w5-valgrind"] },

{ id: "w5-files", w: 5, t: "Файлдармен жұмыс: fopen, fread, fwrite, fclose",
  tags: "file файл fopen fclose fread fwrite fprintf fscanf fgetc fputc FILE * r w a mode режим csv jpeg bytes байт binary recover forensics copy cp",
  s: "fopen(\"аты\", \"r\"/\"w\"/\"a\") файлды ашады және FILE * қайтарады (ашылмаса NULL). Оқу: fread(буфер, өлшем, саны, file), fgetc; жазу: fwrite, fprintf, fputc. Әр ашылған файлды fclose-пен жабу керек. 'r' — оқу, 'w' — жазу (тазалайды!), 'a' — соңына қосу.",
  terms: [["FILE *","файл дескрипторына көрсеткіш"],["\"r\" / \"w\" / \"a\"","оқу / жазу (өшіреді) / қосу"],["fread / fwrite","байт блоктарымен оқу / жазу"],["fclose","файлды жабу"],["BYTE","uint8_t: 1 байт"]],
  code: { l: "c", c: c`FILE *in = fopen("a.txt", "r");
if (in == NULL) return 1;

FILE *out = fopen("copy.txt", "w");
uint8_t b;
while (fread(&b, 1, 1, in) != 0)    // 0 -> файл аяқталды
    fwrite(&b, 1, 1, out);

fclose(in);
fclose(out);` },
  bad: ["fopen нәтижесін тексермеу.", "fclose ұмыту.", "\"w\" режимінде бар файлды өшіріп алу.", "fread-тің қайтарған санын тексермей циклдау."],
  rel: ["w5-malloc","w5-hex"] },

/* ================= 6 АПТА ================= */
{ id: "w6-struct", w: 6, t: "struct және typedef: өз тип жасау",
  tags: "struct структура typedef type alias custom type өз типі field member өріс -> . arrow dot dereference person name number student record құрылым data structure",
  s: "struct — әртүрлі типті бірнеше мәнді бір атаумен топтайды. typedef жаңа ат береді. Өріске қол жеткізу: s.field (struct-тың өзі), p->field (struct-қа көрсеткіш; (*p).field-тің қысқасы).",
  terms: [["struct","өрістерден тұратын құрама тип"],["typedef","типке лақап ат"],[".","struct айнымалысының өрісі"],["->","көрсеткіш арқылы өріс"]],
  code: { l: "c", c: c`typedef struct
{
    string name;
    int    age;
}
person;

person p;
p.name = "Aibek";
p.age  = 19;

person *pp = &p;
printf("%s %i\n", pp->name, pp->age);` },
  bad: ["Көрсеткіш үшін '.' қолдану (-> керек).", "struct ішіндегі көрсеткішке жад бөлмеу."],
  rel: ["w6-linkedlist","w5-pointers"] },

{ id: "w6-dynarray", w: 6, t: "Динамикалық массив (realloc)",
  tags: "dynamic array динамический массив resize realloc grow capacity size vector arraylist көлемін өзгерту copy memcpy malloc double amortized",
  s: "Қарапайым массивтің көлемі тұрақты. Көлемін өзгерту үшін: жаңа үлкенірек жад бөл (malloc/realloc), ескі мәндерді көшір, ескісін free ет. Жиі қолданылатын тактика — сыйымдылықты (capacity) екі есе ұлғайту. Минус: көшіру кезінде O(n) уақыт.",
  terms: [["Capacity / size","сыйымдылық / нақты элемент саны"],["realloc","жадты ұлғайтады (қажет болса көшіреді)"],["Қосу O(n)","массив толса, көшіру қажет"]],
  code: { l: "c", c: c`int *list = malloc(3 * sizeof(int));
// ... толды, 4-ші элемент керек:
int *tmp = realloc(list, 4 * sizeof(int));
if (tmp == NULL) { free(list); return 1; }
list = tmp;
list[3] = 4;
free(list);` },
  bad: ["realloc нәтижесін NULL-ға тексермеу.", "Ескі жадты free-ден кейін қолдану."],
  rel: ["w5-malloc","w6-linkedlist","w6-tradeoffs"] },

{ id: "w6-linkedlist", w: 6, t: "Байланысқан тізім (Linked list)",
  tags: "linked list связный список байланысқан тізім node түйін next head pointer dynamic insert prepend append delete traverse struct node* malloc singly жалғанған элемент",
  s: "Тізім түйіндерден (node) тұрады: әр түйінде мән және келесі түйінге көрсеткіш (next). Тізімнің басын head көрсеткіші сақтайды. Артықшылығы: қосу басына O(1), көлемі динамикалық, көшіру жоқ. Кемшілігі: индекс бойынша қол жеткізу және іздеу O(n); әр түйінге қосымша жад (көрсеткіш).",
  terms: [["node","мән + next көрсеткіш"],["head","тізімнің бірінші түйініне көрсеткіш (NULL = бос тізім)"],["next == NULL","тізімнің соңы"],["Traverse","тізімді басынан соңына дейін жүру"]],
  code: { l: "c", c: c`typedef struct node
{
    int number;
    struct node *next;
}
node;

node *head = NULL;

// Басына қосу (prepend): O(1)
node *n = malloc(sizeof(node));
if (n == NULL) return 1;
n->number = 5;
n->next = head;     // АЛДЫМЕН next, сонан соң head
head = n;

// Жүру:
for (node *p = head; p != NULL; p = p->next)
    printf("%i\n", p->number);` },
  bad: ["Көрсеткіштерді қате ретпен ауыстырып, тізімнің қалғанын жоғалту: head = n; n->next = head — қате!", "p->next NULL тексерусіз dereference.", "Түйіндерді free жасамау (барлығын жүріп босат)."],
  rel: ["w6-ll-ops","w6-struct","w5-malloc","w6-hashtable"] },

{ id: "w6-ll-ops", w: 6, t: "Тізім амалдары: іздеу, соңына қосу, өшіру",
  tags: "linked list insert append delete search free list sorted insert prev previous pointer memory leak free all nodes алу өшіру іздеу соңына qosu traverse tail",
  s: "Іздеу: head-тен next арқылы жүріп, мәнді тексеру: O(n). Соңына қосу: соңғы түйінді тауып (next == NULL) оған жаңасын жалға: O(n) (tail көрсеткіші болса O(1)). Өшіру: алдыңғы түйіннің next-ін өшірілетіннен кейінгіге бағыттап, содан free. Тізімді толық босату: келесіні алдын ала сақтап, free ет.",
  terms: [["prev","алдыңғы түйін көрсеткіші (өшіру үшін)"],["tmp = p->next","free-ге дейін келесіні сақтау"],["Free all","әр түйінді жүріп босату"]],
  code: { l: "c", c: c`bool find(node *head, int x)
{
    for (node *p = head; p != NULL; p = p->next)
        if (p->number == x) return true;
    return false;
}

void free_list(node *head)
{
    while (head != NULL)
    {
        node *next = head->next;   // free-ден БҰРЫН сақта
        free(head);
        head = next;
    }
}` },
  bad: ["free(p); p = p->next; — free-ден кейін қолдану.", "Бірінші/соңғы/жалғыз түйінді өшіру жағдайын ескермеу."],
  rel: ["w6-linkedlist","w5-valgrind"] },

{ id: "w6-hashfn", w: 6, t: "Хеш-функция (hash function)",
  tags: "hash function хеш функция bucket index mod % deterministic collision коллизия sum of chars first letter djb2 key кілт value мән distribution үлестіру",
  s: "Хеш-функция кілтті (мысалы, сөзді) бүтін санға (индекске) айналдырады. Талаптар: әрқашан бірдей кіріске бірдей шығыс (deterministic), тез есептелу, мәндерді бакеттерге біркелкі тарату. Қарапайым мысал: бас әріп — 26 бакет; жақсырақ — әріптердің жиынтығы % N.",
  terms: [["Deterministic","бірдей кіріс -> бірдей шығыс"],["Bucket","хеш мәні бойынша таңдалған 'жәшік'"],["% N","индексті 0…N-1 аралығына сыйғызу"],["Uniform","мәндердің біркелкі таралуы"]],
  code: { l: "c", c: c`const unsigned int N = 26;

unsigned int hash(const char *word)
{
    return toupper(word[0]) - 'A';        // 0..25 (бас әріп)
}

unsigned int hash2(const char *w)         // жақсырақ: қосынды
{
    unsigned long s = 0;
    for (int i = 0; w[i] != '\0'; i++) s = s * 31 + tolower(w[i]);
    return s % 100003;
}` },
  bad: ["Кездейсоқ (rand) хеш -> deterministic емес.", "Нәтиже N-нен үлкен индекс беру (% ұмыту).", "Тек бірінші әріпке негізделген хеш — жиі коллизия."],
  rel: ["w6-hashtable","w6-struct"] },

{ id: "w6-hashtable", w: 6, t: "Хеш-кесте (hash table) және коллизиялар",
  tags: "hash table хеш таблица dictionary словарь collision коллизия chaining separate chaining linear probing bucket load factor O(1) lookup speller dictionary загрузить unload check hash array of linked lists",
  s: "Хеш-кесте = массив + байланысқан тізімдер. Хеш-функция кілт үшін бакет (индекс) береді, ал сол бакеттегі тізімге түйін қосылады. Екі кілт бір бакетке түссе — коллизия: тізімге жалғанады (chaining). Орта есеппен іздеу/қосу O(1), ең нашарда (бәрі бір бакетте) O(n).",
  terms: [["Hash table","массив бакеттер + әрқайсысында тізім"],["Collision","әртүрлі кілттің бір бакетке түсуі"],["Chaining","коллизияны тізімге жалғау арқылы шешу"],["Load factor","элемент саны / бакет саны"],["O(1) average","орта есеппен тұрақты"]],
  code: { l: "c", c: c`#define N 26
node *table[N];                 // бастапқыда барлығы NULL

// Қосу:
unsigned int i = hash(word);
node *n = malloc(sizeof(node));
strcpy(n->word, word);
n->next = table[i];
table[i] = n;

// Іздеу (check):
for (node *p = table[hash(word)]; p != NULL; p = p->next)
    if (strcasecmp(p->word, word) == 0) return true;
return false;

// Босату (unload): әр бакеттегі тізімді free ет` },
  bad: ["table массивін NULL-ға толтырмау (node *table[N] = {NULL} / глобал).", "Сөздерді регистрге тәуелсіз салыстырмау (strcasecmp).", "unload кезінде барлық бакеттегі тізімдерді босатпау (leak).", "Нашар хеш -> бәрі бір бакетте -> O(n)."],
  rel: ["w6-hashfn","w6-linkedlist","w6-tradeoffs","w5-valgrind"] },

{ id: "w6-stack-queue", w: 6, t: "Stack (LIFO) және Queue (FIFO)",
  tags: "stack стек queue очередь lifo fifo push pop enqueue dequeue top front back array linked list last in first out first in first out abstract data type adt",
  s: "Stack — соңғы кірген бірінші шығады (LIFO): push қосады, pop ең үстіңгісін алады (табақтар үйіндісі). Queue — бірінші кірген бірінші шығады (FIFO): enqueue соңына қосады, dequeue басынан алады (кезек). Екеуін де массивпен немесе байланысқан тізіммен жасауға болады.",
  terms: [["LIFO","Last In, First Out — stack"],["FIFO","First In, First Out — queue"],["push / pop","stack-ке қосу / алу"],["enqueue / dequeue","queue-ге қосу / алу"]],
  code: { l: "c", c: c`typedef struct { int items[100]; int top; } stack;

void push(stack *s, int x) { s->items[s->top++] = x; }
int  pop(stack *s)         { return s->items[--s->top]; }
// top = 0 -> бос. push(1), push(2), pop() -> 2` },
  bad: ["Бос стектен pop жасау (underflow).", "Толған массив-стекке push (overflow)."],
  rel: ["w6-linkedlist","w6-dynarray","w5-layout"] },

{ id: "w6-trees", w: 6, t: "Ағаштар: BST және Trie (шолу)",
  tags: "tree дерево ағаш binary search tree bst root түбір left right child leaf жапырақ trie префиксное дерево prefix recursion рекурсия insert search O(log n) balanced сбалансированное",
  s: "Бинарлы іздеу ағашы (BST): әр түйіннің сол жағында одан кіші, оң жағында одан үлкен мәндер. Іздеу ағаш бойымен төмен түседі: теңгерілген болса O(log n). Trie — сөзді таңба-таңбамен ағашқа орналастыру (префикс бойынша жылдам іздеу), іздеу уақыты сөздің ұзындығына тәуелді, деректер санына емес.",
  terms: [["BST","left < node < right"],["Root / leaf","түбір / жапырақ (бала жоқ)"],["Balanced","тереңдігі ≈ log n"],["Trie","префикс ағашы; әр түйін — 26 бала көрсеткіш"]],
  code: { l: "c", c: c`typedef struct tnode
{
    int number;
    struct tnode *left, *right;
}
tnode;

bool search(tnode *t, int x)
{
    if (t == NULL) return false;           // base case
    if (x < t->number) return search(t->left, x);
    if (x > t->number) return search(t->right, x);
    return true;
}` },
  bad: ["Теңгерімсіз ағаш (өсу ретімен қосылса) -> тізімге айналады, O(n).", "Рекурсияда NULL base case-ті ұмыту."],
  rel: ["w6-linkedlist","w4-recursion","w4-binary","w6-tradeoffs"] },

{ id: "w6-tradeoffs", w: 6, t: "Деректер құрылымдарын салыстыру (шпаргалка)",
  tags: "compare cheat sheet шпаргалка tradeoffs array linked list hash table tree stack queue complexity O(1) O(n) O(log n) select data structure қайсысын таңдау сравнение структур",
  s: "Таңдау сұрағы: не тез керек — қол жеткізу, қосу, іздеу? Массив: индекс бойынша O(1), бірақ көлемі тұрақты, ортаға қосу O(n). Тізім: қосу басына O(1), көлем динамикалық, іздеу O(n). Хеш-кесте: орта есеппен O(1), реті жоқ. BST: O(log n), сұрыпталған күйде.",
  terms: [["Time vs memory","уақыт пен жадтың арасындағы келісім"],["Тез іздеу","хеш-кесте"],["Реттелген жүру","BST"]],
  code: { l: "txt", c: c`                  қол жеткізу   іздеу     қосу      өшіру
массив            O(1)          O(n)      O(n)      O(n)
сұрыпталған масс. O(1)          O(log n)  O(n)      O(n)
байл. тізім       O(n)          O(n)      O(1)*     O(n)
хеш-кесте (орта)  —             O(1)      O(1)      O(1)
BST (баланс.)     —             O(log n)  O(log n)  O(log n)
* басына қосу` },
  bad: ["Құрылымды 'танымал' болғандықтан таңдау, талапты талдамай."],
  rel: ["w4-bigo","w6-hashtable","w6-linkedlist","w6-dynarray"] },
];

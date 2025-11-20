// 1-masala
// Berilgan arrayga bitta qiymat qo'shing.
// Foydalanish: push()
// function addToEnd(arr, value)

// const arr = ["salom mening ismim"];
// arr.push("Javohir");
// console.log(arr);

// const num = [1, 2, 3, 4];
// num.push(15);
// console.log(num);

///  Tushuntirish
////  Bu yerda push() arrayning metodidan foydalanilgan yani  bu metod orqali biz arrayning ohiriga yangi qiymat qosholamiz!

// // 2-masala
// // Arrayning oxirgi elementini olib tashlang.
// // Foydalanish: pop()
// // function removeLast(arr)

// const arr = ["Men usta chatgptchiman", "Yolgon'"];
// arr.pop();
// console.log(arr);

// const num = ["sarvar", "bobur", "mirzo", 7];
// num.pop();
// console.log(num);

// //  Tushuntirish
// //   pop() Arrayning ohirgi elementini olib tashlaydi, ishlatilinishi juda ham oddiy yani parametr qabul qilmaydi shunchaki arr.pop() va ishlaydi

// 3-masala
// Array boshiga yangi element qo'shing.
// Foydalanish: unshift()
// function addToStart(arr, value)

// const wor = [1, 2, 3, 4, 5];
// wor.unshift("salom");
// console.log(wor);

// const arr = ["salom", "Hayir"];
// arr.unshift("alvido");
// console.log(arr);

// Tushuntirish
//   array unshift() bu metod array ichidagi funksiyalar oldiga yangi element qoshadi, yani biz elementlar yoki matn boshiga yangi malumot qoshmoqchi bo'lsak unshift()dan foydalanamiz

// 4-masala
// Arrayning birinchi elementini olib tashlang.
// Foydalanish: shift()
// function removeFirst(arr)

// const arr = ["Gitler", "Yaxshi inson bo'lgan!"];
// arr.shift();
// console.log(arr);

///  Tushuntirish
//  array shift() array ichidagi birinchi elementini ochirib tashlayfi unshift()ni teskarisi yani unshift() qoshadi shift()esa ochiradi

// 5-masala
// Stringdagi bo'sh joylarni olib tashlang.
// Foydalanish: trim()
// function cleanString(str)

// console.log("   Salom    ".trim());
// console.log("   Salom    ".length);

/// Tushuntirish
//   .trim() parametr olmaydi shunchaki string ichidagi bosh joylarni olib tashlaydi ong va chap tomonlarni lekin ortaga tegmaydi.
// BU yerda korishimiz mumkun birinchisida trim() orqali qilingan da lenght 5 chiqadi lekin trim() siz holatda 12.

// 6-masala
// Berilgan string katta harflarga oâ€˜tkazilsin.
// Foydalanish: toUpperCase()
// function shout(str)

// console.log("uzbekistan".toUpperCase());

// Tushuntirish
// toUpperCase() stringni ichidagi elementlani katta shriftlarda yozib beradi css dagi kabi!

// 7-masala
// Massivda qiymat bor-yo'qligini tekshiring.
// Foydalanish: includes()
// function hasValue(arr, value)

// console.log("Salom dunyo".includes("o"));

// Tushuntirish
// includes() string ichidagi qiymatni bor yoqligini aniqlab beruvchi metod yani biz ( qiymat) kiritamiz matn ichidan qidirib bor yoqligini aniqlab beradi!

// 8-masala
// Berilgan so'z "a" harfi bilan boshlanishini tekshiring.
// Foydalanish: startsWith()
// function startsWithA(str)

// console.log("Azamat yaxsih inson".startsWith("Azamat"));
// console.log("Aziz".startsWith("a"));

// Tushuntirish
// startWith(sozning bosh harfi yoki sozni ozi) Birinchi soz yoki harfni aniqlab beradi yani birinchi soz shumi yoki yoqligini!

// 9-masala
// Berilgan array ichida "apple" borligini aniqlang.
// Foydalanish: includes()
// function containsApple(arr)

// const arr = [1, "salom ", 15, 87, "apple"];

// console.log(arr.includes("apple"));

// Tushuntirish
//  includes() bu stringda qanday ishlagan bo'lsa array da ham shunday ishlaydi faqat bitta string ichiga kop matn yozib uni ichidan biron so'zni qidirganda ishlamas akan aray korinishida bolishi kerak ekan alohida element korinishida!

// 10-masala
// Object ichidagi barcha kalitlarni arrayga aylantiring.
// Foydalanish: Object.keys()
// function getKeys(obj)

// const obj = {
//   name: "Javohir",
//   age: 18,
// };
// console.log(Object.keys(obj));

// Tushuntirish
// Object.keys(obj) hop buni vazifasi obyekt ichidagi barcha key larni arrayga [] aylantirib beradi faqatgina key larni ularni qiymatini emas!

// 11-masala
// Object ichidagi barcha qiymatlarni arrayga o'tkazing.
// Foydalanish: Object.values()
// function getValues(obj)

// const obj = {
//   job: "Buzgunchilik",
//   workplace: "online places",
//   level: "infinite",
// };
// console.log(Object.values(obj));

// Tushuntirish
// Object.values() bu esa faqatgina qiymatlarini arrayga aylantirib beradi keylarini emas!

// 12-masala
// String ichidagi barcha bo'sh joylarni olib tashlang.
// Foydalanish: replaceAll(" ", "")
// function removeSpaces(str)

// console.log(" salom mening ismim Javohir".replaceAll(" ", ""));

// Tushuntirish
// replaceAll() bu orqali string ichidagi istalgan sozni ozgartirish mumkun yani u soz necha marta ishtirok etgan bolsa barchasi o'zgaradi va bu kode da bu bosh joylarni olib tashladi va text bir biriga yopishib qoldi!

// 13-masala
// Arrayning teskari ko'rinishini qaytaring.
// Foydalanish: reverse()
// function reverseArray(arr)

// const arr = [12, 98, "web"];
// arr.reverse();
// console.log(arr);

// Tushuntirish
// reverse() array ichidagi malumotlarni teskari qilib beradi yani ketma ketligini ozgartirib beradi!

// 14-masala
// Object.entries orqali objectni key-value arrayga aylantiring.
// Foydalanish: Object.entries()
// function objectToEntries(obj)

// const obj = {
//   name: "Javohir",
//   age: 18,
//   surname: "Rahimjonov",
// };

// console.log(Object.entries(obj));

// Tushuntirish
//  Object.entries() obyektni arrayga aylantiradi yani key ni ham value ni ham array ichiga solib beradi!

// 15-masala
// Object ichida "admin" degan key bormi?
// Foydalanish: hasOwnProperty()
// function hasAdmin(obj)

// const obj1 = {
//   chanell: "Muwahid",
//   owner: "Javohir",
//   admin: "Javohir",
// };
// console.log(obj1.hasOwnProperty("admin"));

// const obj = {
//   chanell: "Muwahid",
//   owner: "Javohir",
// };
// console.log(obj.hasOwnProperty("admin"));

// Tushuntirish
//  hasOwnProperty() bu orqali biz obyekt ichidagi keyni tekshirishimiz mumkun yani kalit sozni bor yoqligini lekin qiymatni emas!

// 16-masala
// Stringning oxirgi 3 ta harfini ajrating.
// Foydalanish: slice()
// function lastThree(str)

// console.log("Uzbekistan".slice(7));

// Tushuntirish
// slice() yordamida string ichidagi malumotlarni joylashuviga qarab turib hohlagan joyimizdan qirqib olishimiz mumkun va biz qirqigan jodan uyogi ekranga chiqadi!

// 17-masala
// Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qo'shing.
// function increaseAge(obj)

// const obj = {
//   name: "Satorali",
//   age: 34,
// };
// console.log(Object.entries(obj));

//  Tushuntirish
//

// 18-masala
// Stringni ichidagi har bir bo'shliqdan keyin vergul qo'shing.
// Masalan: "salom dunyo" => "salom, dunyo"
// function addComma(str)

// console.log("Men Uzbekistani yaxshi koraman".replaceAll(" ", ","));

// Tushuntirish
// bu yerda soralayotgan narsa har bir boshliq uchun , qoyish kerak. Men qilgan amal replaceAll(" ",",") yani bu funksiya barcha bosh joylarni topadi va hamasi uchun "," qoyib chiqadi!

// 19-masala
// Massivda oxirgi bo'lib qayerda "banana" turganini toping.
// Foydalanish: lastIndexOf()
// function lastBananaIndex(arr)

// const arr = [ 36, "Buxoro", "Banana", "Fargona"];
// arr.lastIndexOf("Banana");
// console.log(arr);

// Tushuntirish
// Mantiq shundaki bananani nechinchi indexda turganini topish kerak lastIndexOf("Banana") qilganimda natija barcha elementlarni index sini chiqarib berdi!

// 20-masala
// Massivda 2-dan 5-gacha bo'lgan elementlarni kesib oling.
// Foydalanish: slice()
// function sliceMiddle(arr)

// const arr = [2, 4, 6, "bobur", 9, "mars", 34, 76];

// console.log(arr.slice(2, 5));

// Tushuntirish
// Bu yerda mantiq oddiy yani slice() orqali array ichidagi elementlarni 2-dan 5-gacha bolganlarini kesib olindi (2,5) yordamida!

// 21-masala
// String ichida "javascript" so'zini "JS" bilan almashtiring.
// Foydalanish: replaceAll()
// function shortenJS(str)

// console.log(
//   "Salom men front-end dasturchisi bo'lmoqchiman va hozir javascriptni organayapman".replace(
//     "javascript",
//     "JS "
//   )
// );

// Tushuntirish
// Mantiq juda oddiy yani string ichidagi javascript sozini JS sozi bn almashtirib qoyish kerak buning uchun replace() ni ishlatamiz!

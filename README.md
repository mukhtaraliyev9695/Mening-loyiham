# Viktorina

Kahoot'ga o'xshash sinf viktorinasi. O'quvchilar telefonda PIN kod bilan kiradi, o'qituvchi ekranida javoblar va reyting jonli ko'rinadi.

- **O'quvchilar uchun:** `index.html` — PIN va ism kiritib, javob tugmalarini bosadi.
- **O'qituvchi uchun:** `host.html` — testlarni tuzish, o'yinni boshlash, jonli javoblar, reyting va CSV natija.

## Sozlash

1. Firebase'da loyiha oching va **Realtime Database** yarating.
2. `database.rules.json` ichidagini Realtime Database → Rules bo'limiga qo'ying va "Publish" bosing.
3. Web app qo'shing va `firebaseConfig` qiymatlarini `config.js` fayliga yozing.
4. GitHub Pages yoqilgan bo'lsa, sayt `https://<akkaunt>.github.io/<repo>/` manzilida ishlaydi.

## Ball hisoblash

To'g'ri javob vaqtga qarab 500–1000 ball oladi: qancha tez bo'lsa, shuncha ko'p. Noto'g'ri yoki kechikkan javob — 0 ball.

Testlar o'qituvchining brauzerida saqlanadi. Boshqa kompyuterga o'tkazish uchun "Eksport" va "Import" tugmalaridan foydalaning.

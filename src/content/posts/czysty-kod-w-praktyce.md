---
title: Czysty kod w praktyce
description: Nazwy, funkcje i drobne nawyki, które po latach robią największą różnicę.
tag: dobre-praktyki
code: "if (user == null) return;"
date: 2026-11-28
---

To przykładowy wpis. Zastąp go własną treścią.

## Nazwy mają znaczenie

Dobra nazwa oszczędza komentarz. Zła nazwa wymaga trzech.

```js
function getActiveUsers(users) {
  return users.filter((user) => user.isActive);
}
```

## Wczesny powrót

Zamiast zagnieżdżać warunki, wychodź z funkcji, gdy dalsza praca nie ma sensu: `if (user == null) return;`.

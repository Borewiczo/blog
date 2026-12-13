---
title: Jak AI przyśpieszyło pracę programisty?
description: Ta sama zmiana w 6 serwisach – w 2024 roku ręcznie 7,5 MD, w 2026 z Claude Code 3,5 MD. Co zyskałem i na co trzeba uważać.
tag: ai
code: "claude --permission-mode plan"
date: 2026-12-13
---
## 2024: wszystko ręcznie

Jest rok 2024. W firmie, w której pracuję, dostaję zadanie wyceny czasu wykonania zmian proponowanych przez klienta. Według klienta zmiany miały być proste, jednak po głębszej analizie, trwającej ok. 4 godzin, okazuje się, że zmiany nie są wcale takie trywialne i dotykają aż 6 serwisów... Końcowa wycena czasowa opiewa na 6 MD (man-days).

Ostatecznie klient wycenę zaakceptował, zmiany zostały wprowadzone, przetestowane przez testerów i wdrożone na produkcję. 3 tygodnie później przyszło zgłoszenie o problemie w zaimplementowanej funkcjonalności. Po 8 godzinach analizy, debugowania i szukania przyczyny powstał fix łatający ten problem. Okazało się, że w pewnej specyficznej sytuacji występuje *race condition* (czyli błąd współbieżności, gdzie wynik działania programu zależy od nieprzewidywalnej kolejności wykonywania operacji przez kilka wątków), który powodował problemy z tą funkcją.

Podsumowując, łączny czas poświęcony na tę zmianę wyniósł **7,5 MD**:

- wycena zmian – 0,5 MD
- wprowadzenie zmian do kodu – 6 MD
- fix problemu – 1 MD

## 2026: z Claude Code

Jest rok 2026. We wszystkich aplikacjach mam podpięty Claude Code. Klient zgłasza zapotrzebowanie na kolejne zmiany. Piszę prompta do Claude z dokładnym opisem zmian klienta i zlecam wykonanie studium wykonalności i nakładu pracy. W międzyczasie, gdy Claude analizuje kod, wykonuję pracę nad innymi projektami. Od czasu do czasu odpowiadam tylko na pytania Claude Code, które pojawiają się w trakcie wyceny, oraz nakierowuję go na właściwy tok rozumowania, kiedy zaczyna odbiegać od tematu.

Okazuje się, że zmian jest sporo i dotyczą tych samych 6 serwisów co w 2024 roku. Wynik otrzymuję po ok. 4 godzinach pracy, czyli podobnie jak 2 lata temu. Różnica jednak polega na tym, że obecnie w międzyczasie robiłem inne rzeczy, a analiza była tylko dodatkiem. Gdybym musiał sam kodować, wycena czasu wykonania wynosiłaby również 6 MD, a z pomocą Claude maleje to do ok. 3 MD.

### Dlaczego 3 MD, a nie 10 minut?

Pewnie w tym miejscu część z was zadaje sobie pytanie: czy faktycznie Claude Code będzie to implementował 3 MD? W Claude można włączyć tryb *auto mode*, który zakoduje to w 10 minut, jednak tracimy możliwość śledzenia zmian, których dokonuje za nas Claude w kodzie. Tym samym nie możemy na etapie kodowania zareagować, jeżeli AI zrobi coś nie po naszej myśli.

Lepszym trybem jest *Plan Mode*, gdzie każda zmiana na początku wymaga rozpisania planu, a potem akceptowania każdej zmiany w kodzie. Dzięki temu możemy zrozumieć, w jaki sposób dana funkcjonalność została zakodowana. W końcu to programista, a nie AI, odpowiada za to, co znajduje się w kodzie. Stąd wzięły się te 3 MD zamiast 10 minut.

Podsumowując, łączny czas podobnej zmiany jak w 2024 roku wyniósł **3,5 MD**:

- wycena zmian – 4 godziny, ale realnie moja praca to pewnie 2 godziny, reszta to analiza Claude Code
- wprowadzenie zmian do kodu – 3 MD

## Porównanie

| Etap | 2024 | 2026 (Claude Code) |
|:---|---:|---:|
| Wycena zmian | 0,5 MD | 0,5 MD* |
| Wprowadzenie zmian do kodu | 6 MD | 3 MD |
| Fix problemu po wdrożeniu | 1 MD | – |
| **Razem** | **7,5 MD** | **3,5 MD** |

\* realnie ok. 2 godziny mojej pracy, reszta to analiza Claude Code

## Wnioski

Użycie Claude Code spowodowało zmniejszenie czasu wykonania zmian prawie o połowę. Dodatkowo, dzięki szczegółowej analizie wykonanej na podstawie kodu przez Claude, jest mniejsze ryzyko wystąpienia błędów, bo dobrze sobie radzi z wyłapywaniem brzegowych problemów w logice biznesowej.

Nadal jednak jest to tylko narzędzie, które ma wspomagać programistę, a nie go zastępować. Z tego powodu trzeba zawsze śledzić, jakie zmiany wprowadza agent AI w kodzie, a przed wypuszczeniem kodu stworzonego przez Claude dokładnie rozumieć, co się w nim dzieje.

Obecny rozwój sztucznej inteligencji spowodował, że każdy jest w stanie na podstawie tylko słownego opisu stworzyć działającą aplikację. Nie znaczy to jednak, że taka osoba staje się automatycznie programistą, bo do tego daleka droga. Styl ten został nazwany „vibe codingiem” przez Andreja Karpathy’ego, jednego z twórców OpenAI.

Claude Code przyśpieszył średnio dwukrotnie czas realizacji zadań, ale jednocześnie zwiększył dwukrotnie ilość zadań. Co więcej, odciążył mnie również w ich analizie. Muszę jednak bardzo uważać na to, co wykonuje za mnie AI. Przesadne zaufanie do Claude Code mogłoby doprowadzić do zaniku podstawowej umiejętności, jaką jest zrozumienie kodu. A moim zdaniem brak zrozumienia tego, za co ponosi się odpowiedzialność, nie świadczy o programiście najlepiej.

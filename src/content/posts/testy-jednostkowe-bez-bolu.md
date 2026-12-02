---
title: Testy jednostkowe bez bólu
description: Jak pisać testy, które pomagają zmieniać kod, a nie go blokują.
tag: testowanie
code: "assert result == expected;"
date: 2026-11-20
---

To przykładowy wpis. Zastąp go własną treścią.

## Testuj zachowanie, nie implementację

Test powinien przetrwać refaktoryzację, jeśli zachowanie kodu się nie zmieniło.

```python
def test_sum():
    result = add(2, 3)
    assert result == 5
```

---
status: andamento
---

# Memória I

- Explicar como muitas coisas sobre a memória do C é específico de como um **computador moderno** funciona.
- Talvez explicar o que são matrizes?
- Mostrar que uma função `void swap(int x, int y)` não altera os valores, é necessário passar `void (int *px, int *py)`.
- Retomar como o funcionamento da memória RAM foi explicado em [Lista](./listas.md) e expandir para qualquer variável.
- Falar sobre segmentation fault.
- Como a memória do programa é organizada
  - Pesquisar quais são os comportamentos indefinidos e requerimentos da linguagem C quanto ao modo como a memória do programa deve funcionar
    - Virtual Memory Address
    - Stack
- Representação em binário dos tipos primitivos (conexão com [Variáveis](./variaveis.md))
- O que são ponteiros
- Falar sobre conversão de valores (int para float, float para int) com exemplos em código, com e sem printf (misturar com operações também).

## Promessas

- Como o computador representa os valores `int`, `float`, `double`, `char` e `bool`? O que é `unsigned`?
- Quando usar o `float` e o `double`? Qual é a diferença entre eles?
- Como o `int` representa números negativos?
- O que é o `NULL`?

**Parte 1**: Representação em binário

**Parte 2**: Estrutura da stack, como as variáveis são armazenadas. Ponteiros e arrays.

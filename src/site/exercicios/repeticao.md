# Exercícios: Estrutura de Repetição

## Prevendo a saída

Sem compilar, diga o que os trechos a seguir imprimem. Rastrear o código **na mão**, como fizemos na tabela de iterações, pode te ajudar a prevêr a saída.

```c title="Trecho A"
int n = 10;

while (n > 0)
{
    printf("%d ", n);

    n = n - 3;
}

printf("\n");

printf("n vale %d\n", n);
```

```c title="Trecho B"
int x = 1;

while (x < 100)
{
    x = x * 2;
}

printf("x vale %d\n", x);
```

??? resposta

    **Trecho A**

    ```
    10 7 4 1
    n vale -2
    ```

    O `n` começa em `#!c 10`, e a cada iteração diminui `#!c 3`: o `#!c 10`, o `#!c 7`, o `#!c 4` e o `#!c 1` são impressos. Depois do `#!c 1`, `n` vira `#!c -2`, a condição `#!c -2 > 0` é falsa e o loop termina. Repare que o `#!c -2` **nunca é impresso dentro do loop**, mas **é** o valor final de `n`.

    **Trecho B**

    ```
    x vale 128
    ```

    `x` percorre `#!c 1`, `#!c 2`, `#!c 4`, `#!c 8`, `#!c 16`, `#!c 32`, `#!c 64` e `#!c 128`. Com `x` valendo `#!c 64`, a condição `#!c 64 < 100` ainda é verdadeira, então ele dobra mais uma vez e **ultrapassa** `#!c 100`. O `#!c while` só percebe isso **na próxima verificação**.

## Múltiplos de 3 ou 5

Esse exercício **não tem modelo**: some todos os números **menores que 1000** que sejam múltiplos de `#!c 3` **ou** de `#!c 5`. Use o que vimos em [Condicionais](./condicionais.md): o operador módulo (`#!c %`) e o "OU" (`#!c ||`).

A saída esperada é:

```console
$ ./main
Soma dos múltiplos de 3 ou 5 menores que 1000:
233168
```

??? dica

    Um número é múltiplo de `#!c 3` quando o **resto** da divisão dele por `#!c 3` vale `#!c 0`. Você vai precisar de um `#!c if` (ou de uma variável `#!c bool`) **dentro** do `#!c while`. Atenção: a atualização do contador **não** pode ficar dentro do `#!c if`. Por quê?

??? resposta

    Esse problema une as duas ideias que vimos: o `#!c while` percorre os números, e o `#!c if` decide **quais** entram na soma. Como em [Condicionais](./condicionais.md), damos um nome à condição:

    ```c hl_lines="16-19 21-24"
    #include <stdbool.h>
    #include <stdio.h>

    int main(void)
    {
        const int limite = 1000;

        int soma = 0;
        int contador = 1;

        while (contador < limite)
        {
            bool eh_multiplo = (contador % 3 == 0) || (contador % 5 == 0);

            if (eh_multiplo)
            {
                soma = soma + contador;
            }

            contador = contador + 1;
        }

        printf("Soma dos múltiplos de %d ou %d menores que %d:\n", primeiro_divisor, segundo_divisor, limite);
        printf("%d\n", soma);

        return 0;
    }
    ```

    A atualização do contador fica **fora** do `#!c if`, já que ele precisa avançar **sempre**. Se estivesse dentro, ele só avançaria nos múltiplos, e no primeiro número que **não** fosse múltiplo (como o `#!c 1`) o programa entraria em um loop infinito.

## Sequência de Collatz

Os exercícios anteriores têm algo em comum: já sabíamos **quantas iterações** teríamos, ou ao menos tínhamos como calcular. Agora, um problema de **contagem desconhecida**, como os juros.

Dado um número inteiro **positivo**, aplique repetidamente a regra a seguir **até chegar em 1**:

- Se o número for **par**, divida-o por 2.
- Se o número for **ímpar**, multiplique-o por 3 e some 1.

Conte quantos **passos** foram necessários. Por exemplo, partindo do `#!c 6` a sequência é `#!c 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1`, ou seja, 8 passos.

```c
#include <stdio.h>

int main(void)
{
    // Entrada:

    const int numero_inicial = 27;

    // Saída:

    return 0;
}
```

Para `#!c 27`, a saída esperada é:

```console
$ ./main
Começando em 27, chegou em 1 após 111 passos.
```

!!! atenção

    Se você errar a condição do `#!c while`, o programa cai em um loop infinito. Use ++ctrl+c++ para interrompê-lo. Teste **apenas** com números positivos: com `#!c 0`, o número é par, `#!c 0 / 2` vale `#!c 0` e o loop **nunca** termina.

??? dica

    Você precisa de um **contador** (`passos`) e de uma variável que **muda** a cada iteração (o número atual). Por que não podemos alterar a `numero_inicial` diretamente? Qual é a condição para o loop **continuar**?

??? resposta

    Como `numero_inicial` é constante, criamos uma variável `atual` para acompanhar a sequência. O loop continua **enquanto** `atual` for **diferente** de `#!c 1`. Dentro dele, um `#!c if` escolhe a regra e o contador registra o passo:

    ```c
    #include <stdio.h>

    int main(void)
    {
        // Entrada:

        const int numero_inicial = 27;

        // Saída:

        int atual = numero_inicial;
        int passos = 0;

        while (atual != 1)
        {
            if (atual % 2 == 0)
            {
                atual = atual / 2;
            }
            else
            {
                atual = atual * 3 + 1;
            }

            passos = passos + 1;
        }

        printf("Começando em %d, chegou em %d após %d passos.\n", numero_inicial, destino, passos);

        return 0;
    }
    ```

    Nesse problema **não há como saber** quantas iterações teremos sem executar o programa. A sequência de `#!c 27`, por exemplo, sobe até `#!c 9232` antes de descer. Ainda mais curioso: ninguém conseguiu provar que **todo** número positivo chega em `#!c 1`. Essa é a famosa *Conjectura de Collatz*, um problema em aberto da matemática.

    Para quem quiser um desafio extra, modifique o programa para também mostrar o **maior valor** atingido na sequência (para `#!c 27`, são `#!c 9232`).


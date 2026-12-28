# Exercícios: Estrutura de Repetição

## Prevendo a saída

> `#!c while`; rastreamento das iterações na mão; valor da variável de controle ao final do _loop_.

Sem compilar, diga o que os trechos a seguir imprimem. Rastrear o código **na mão**, como fizemos na tabela de iterações, pode te ajudar a prever a saída.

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

> `#!c while` e `#!c for`; acumulador e contador; condicional dentro de um _loop_; operador módulo (`#!c %`) e "OU" (`#!c ||`).

Some todos os números **menores que 1000** que sejam múltiplos de `#!c 3` **ou** de `#!c 5`. Use o que vimos em [Condicionais](./condicionais.md): o operador módulo (`#!c %`) e o "OU" (`#!c ||`).

Esse exercício não tem modelo.

A saída esperada é:

```console
$ ./multiplos
Soma dos múltiplos de 3 ou 5 menores que 1000:
233168
```

??? dica

    Um número é múltiplo de `#!c 3` quando o **resto** da divisão dele por `#!c 3` vale `#!c 0`. Você vai precisar de um `#!c if` (ou de uma variável `#!c bool`) **dentro** do `#!c while`. Atenção: a atualização do contador **não** pode ficar dentro do `#!c if`. Por quê?

??? resposta

    === "Usando o `#!c while`"

        Esse problema une as duas ideias que vimos: o `#!c while` percorre os números, e o `#!c if` decide **quais** entram na soma. Como em [Condicionais](./condicionais.md), damos um nome à condição:

        ```c title="multiplos.c"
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

            printf("Soma dos múltiplos de 3 ou 5 menores que %d:\n", limite);
            printf("%d\n", soma);

            return 0;
        }
        ```

    === "Usando o `#!c for`"

        Essa é a resposta esperada. Como estamos fazendo um contador, o `#!c for` é a melhor opção. No código eu troquei a variável `contador` por `i`:

        ```c title="multiplos.c"
        #include <stdbool.h>
        #include <stdio.h>

        int main(void)
        {
            const int limite = 1000;

            int soma = 0;
            for (int i = 0; i < limite; i += 1)
            {
                bool eh_multiplo = (i % 3 == 0) || (i % 5 == 0);

                if (eh_multiplo)
                {
                    soma = soma + i;
                }
            }

            printf("Soma dos múltiplos de 3 ou 5 menores que %d:\n", limite);
            printf("%d\n", soma);

            return 0;
        }
        ```

    A atualização do contador fica **fora** do `#!c if`, já que ele precisa avançar **sempre**. Se estivesse dentro, ele só avançaria nos múltiplos, e no primeiro número que **não** fosse múltiplo (como o `#!c 1`) o programa entraria em um loop infinito.

## Sequência de Collatz I

> Repetição com contagem desconhecida; `#!c if` e `#!c else` dentro de um `#!c while`; contador de passos; paridade com o operador módulo (`#!c %`).

Os exercícios anteriores têm algo em comum: já sabíamos **quantas iterações** teríamos, ou ao menos tínhamos como calcular. Agora, um problema de **contagem desconhecida**, como os juros.

Dado um número inteiro **positivo**, aplique repetidamente a regra a seguir **até chegar em 1**:

- Se o número for **par**, divida-o por 2.
- Se o número for **ímpar**, multiplique-o por 3 e some 1.

Conte quantos **passos** foram necessários. Por exemplo, partindo do `#!c 6` a sequência é `#!c 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1`, ou seja, 8 passos.

```c title="collatz.c"
#include <stdio.h>

int main(void)
{
    // Entrada:

    const int numero_inicial = 27;

    // Saída:

    return 0;
}
```

=== "Teste 1"

    ```c title="Entrada"
    const int numero_inicial = 27;
    ```

    ```console title="Saída"
    $ ./collatz
    Começando em 27, chegou em 1 após 111 passos.
    ```

=== "Teste 2"

    ```c title="Entrada"
    const int numero_inicial = 6;
    ```

    ```console title="Saída"
    $ ./main
    Começando em 6, chegou em 1 após 8 passos.
    ```

!!! atenção

    Se você errar a condição do `#!c while`, o programa cai em um loop infinito. Use ++ctrl+c++ para interrompê-lo. Teste **apenas** com números positivos: com `#!c 0`, o número é par, `#!c 0 / 2` vale `#!c 0` e o loop **nunca** termina.

??? dica

    Você precisa de um **contador** (`passos`) e de uma variável que **muda** a cada iteração (o número atual). Por que não podemos alterar a `numero_inicial` diretamente? Qual é a condição para o loop **continuar**?

??? resposta

    <!-- TODO: Adicionar explicação do porque não pode fazer atual % 3 == 0 (isso é verificar se um número é múltiplo de três e não ímpar!) -->

    <!-- TODO: Explicar o conceito de paridade da matemática (como todo número inteiro só pode ser ímpar ou par). -->

    Como `numero_inicial` é constante, criamos uma variável `atual` para acompanhar a sequência. O loop continua **enquanto** `atual` for **diferente** de `#!c 1`. Dentro dele, um `#!c if` escolhe a regra - como um número inteiro só pode ser par ou ímpar, fazemos apenas uma verificação ao invés de usar algo como `#!c else if (atual % 2 == 1)`:

    ```c title="collatz.c"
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

            passos += 1;
        }

        printf("Começando em %d, chegou em 1 após %d passos.\n", numero_inicial, passos);

        return 0;
    }
    ```

    Nesse problema **não há como saber** quantas iterações teremos sem executar o programa. A sequência de `#!c 27`, por exemplo, sobe até `#!c 9232` antes de descer. Ainda mais curioso: ninguém conseguiu provar que **todo** número positivo chega em `#!c 1`. Essa é a famosa *Conjectura de Collatz*, um problema em aberto da matemática.

    Para quem quiser um desafio extra, modifique o programa para também mostrar o **maior valor** atingido na sequência (para `#!c 27`, são `#!c 9232`).

## Sequência de Collatz II

> Busca do maior valor de uma sequência; inicialização de variáveis; ordem das atualizações dentro do _loop_.

Faça a seguinte alteração no exercício passado: imprima o **maior valor** da sequência, assim como o número de passos.

=== "Teste 1"

    ```c title="Entrada"
    const int numero_inicial = 27;
    ```

    ```console title="Saída" hl_lines="3"
    $ ./collatz
    Começando em 27, chegou em 1 após 111 passos.
    O maior número da sequência foi: 9232
    ```

=== "Teste 2"

    ```c title="Entrada"
    const int numero_inicial = 6;
    ```

    ```console title="Saída" hl_lines="3"
    $ ./main
    Começando em 6, chegou em 1 após 8 passos.
    O maior número da sequência foi: 16
    ```

=== "Teste 3"

    ```c title="Entrada"
    const int numero_inicial = 1;
    ```

    ```console title="Saída" hl_lines="3"
    $ ./main
    Começando em 1, chegou em 1 após 0 passos.
    O maior número da sequência foi: 1
    ```

??? resposta

    A lógica é a seguinte: como não calculamos nenhum número da sequência no começo, o maior número **só pode** ser o `numero_inicial`; para atualizar o `maior_numero`, primeiro temos que atualizar o numero `atual` - então podemos verificar se esse elemento da sequência é de fato o maior:

    ```c title="collatz.c" hl_lines="12 27-30"
    #include <stdio.h>

    int main(void)
    {
        // Entrada:

        const int numero_inicial = 27;

        // Saída:

        int atual = numero_inicial;
        int maior_numero = numero_inicial;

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

            if (atual > maior_numero)
            {
                maior_numero = atual;
            }

            passos += 1;
        }

        printf("Começando em %d, chegou em 1 após %d passos.\n", numero_inicial, passos);
        printf("O maior número da sequência foi: %d\n", maior_numero);

        return 0;
    }
    ```

    Se `maior_numero` valesse `#!c 0`, para a sequência de Collatz do número `#!c 1` a solução estaria errada, mesmo que para a maioria dos outros números não.

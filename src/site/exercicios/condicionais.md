# Exercícios: Condicionais

Assim como em [Exercícios: Variáveis](./variaveis.md), ainda não sabemos pedir dados ao usuário. Por isso, os exercícios **dão as entradas** e você escreve a solução entre o comentário `// Saída:` e o `return 0;`.

## Classificador de Idade

> `#!c if` e `#!c else`.

Crie um programa que receba a idade de uma pessoa como entrada e classifique a categoria correspondente, como saída, de acordo com as regras a seguir:

- **Infantil**: Menor que 12 anos.
- **Juvenil**: De 12 a 17 anos.
- **Adulto**: De 18 a 59 anos.
- **Idoso**: De 60 anos ou mais.

Caso a idade seja negativa, mostre uma mensagem de erro.

```c title="idade.c"
#include <stdio.h>

int main(void)
{
    // Entrada:

    int idade = 8;

    // Saída:

    return 0;
}
```

=== "Teste 1"

    ```c title="Entrada"
    int idade = 8;
    ```

    ```console title="Saída"
    $ ./idade
    Infantil.
    ```

=== "Teste 2"

    ```c title="Entrada"
    int idade = 12;
    ```

    ```console title="Saída"
    $ ./idade
    Juvenil.
    ```

=== "Teste 3"

    ```c title="Entrada"
    int idade = 18;
    ```

    ```console title="Saída"
    $ ./idade
    Adulto.
    ```

=== "Teste 4"

    ```c title="Entrada"
    int idade = 60;
    ```

    ```console title="Saída"
    $ ./idade
    Idoso.
    ```

=== "Teste 5"

    ```c title="Entrada"
    int idade = -1;
    ```

    ```console title="Saída"
    $ ./idade
    Idade inválida!
    ```

??? dica

    Lembre-se de que as verificações vão **alterando as faixas de possíveis valores**. Releia o capítulo [else if](../modulos/condicionais.md#else-if) se preciso.

??? resposta

    ```c title="idade.c"
    #include <stdio.h>

    int main(void)
    {
        // Entrada:

        int idade = 8;

        // Saída:

        if (idade < 0)
        {
            printf("Idade inválida!\n");
        }
        else if (idade < 12)
        {
            printf("Infantil.\n");
        }
        else if (idade <= 17)
        {
            printf("Juvenil.\n");
        }
        else if (idade <= 59)
        {
            printf("Adulto.\n");
        }
        else
        {
            printf("Idoso.\n");
        }

        return 0;
    }
    ```

## Triângulo

> Transformar lógica em `#!c if` e `#!c else`.

Crie um programa que verifique se três retas formam um triângulo, seguindo a seguinte regra: **para todo lado do triângulo, a soma de dois lados deve ser maior que o terceiro**. As retas são valores inteiros.

Caso as retas **não formem** um triângulo, mostre uma mensagem de erro e retorne `-1` da função `main`.

Caso as retas **formem** um triângulo, classifique-o seguindo essas regras:

- Se todos os lados são iguais, então o triângulo é equilátero.
- Se pelo menos dois dos lados são iguais, então ele é isósceles.
- Senão, ele é escaleno.

```c title="triangulo.c"
#include <stdio.h>

int main(void)
{
    // Entrada:

    int a = 3;
    int b = 3;
    int c = 3;

    // Saída:

    return 0;
}
```

=== "Teste 1"

    ```c title="Entrada"
    int a = 3;
    int b = 3;
    int c = 3;
    ```

    ```console title="Saída"
    $ ./triangulo
    Forma um triângulo.
    É um triângulo Equilátero!
    ```

=== "Teste 2"

    ```c title="Entrada"
    int a = 5;
    int b = 8;
    int c = 5;
    ```

    ```console title="Saída"
    $ ./triangulo
    Forma um triângulo.
    É um triângulo Isósceles!
    ```

=== "Teste 3"

    ```c title="Entrada"
    int a = 3;
    int b = 4;
    int c = 5;
    ```

    ```console title="Saída"
    $ ./triangulo
    Forma um triângulo.
    É um triângulo Escaleno!
    ```

=== "Teste 4"

    ```c title="Entrada"
    int a = 1;
    int b = 2;
    int c = 3;
    ```

    ```console title="Saída"
    $ ./triangulo
    Não forma um triângulo.
    ```

??? resposta

    Como vimos no exercício de ["OU"](../modulos/condicionais.md#ou), podemos armazenar o resultado de uma expressão booleana em uma variável. Nesse caso, a variável se chama `#!c eh_triangulo`.

    ```c title="triangulo.c"
    #include <stdbool.h>
    #include <stdio.h>

    int main(void)
    {
        // Entrada:

        int a = 3;
        int b = 3;
        int c = 3;

        // Saída:

        bool eh_triangulo = (a + b > c) && (a + c > b) && (b + c > a);

        if (eh_triangulo)
        {
            printf("Forma um triângulo.\n");
        }
        else
        {
            printf("Não forma um triângulo.\n");
            return -1;
        }

        if (a == b && b == c)
        {
            printf("É um triângulo Equilátero!\n");
        }
        else if (a == b || a == c || b == c)
        {
            printf("É um triângulo Isósceles!\n");
        }
        else
        {
            printf("É um triângulo Escaleno!\n");
        }

        return 0;
    }
    ```

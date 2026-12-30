# Exercícios: Variáveis I

Para fazer esses exercícios, sugiro **reduzir o uso de IA**. Em caso de dúvida, procure primeiro por **sites**, **vídeos** e **tutorias** para te ajudar, use a IA como a última saída.

!!! importante

    Teste suas soluções com **outros valores de entrada**, não só com o do enunciado.

## Entrada e Saída

Como ainda não sabemos como pedir dados para os usuários enquanto o programa está em execução, vamos utilizar um padrão de **entrada** e **saída** para os exercícios.

Os exercícios vão **dar as entradas** e pedir para você criar uma solução entre o _comentário_ `// Saída:` e o `return 0;`.

!!! atenção

    Os comentários começam com `//`. Veremos o que são eles logo em seguida.

### Exemplo de exercício: Soma de Inteiros

!!! pergunta ""

    "Explicação sobre o que o exercício está treinando"

> Como somar e imprimir variáveis do tipo inteiro.

!!! pergunta ""

    Enunciado

Exiba a soma de dois números inteiros `a` e `b`.

!!! pergunta ""

    O que o exercício vai dar

```c title="exemplo.c"
int main(void)
{
    // Entrada:

    int a = 0;
    int b = 0;

    // Saída:

    return 0;
}
```

!!! pergunta ""

    Alguns exercícios vão ter casos de testes

=== "Teste 1"

    ```c title="Entrada"
    int a = 10;
    int b = -2;
    ```

    ```console title="Saída"
    $ ./exemplo
    10 + -2 = 8
    ```

=== "Teste 2"

    ```c title="Entrada"
    int a = 0;
    int b = 3;
    ```

    ```console title="Saída"
    $ ./exemplo
    0 + 3 = 3
    ```

!!! pergunta ""

    A resposta do exercício

??? resposta

    ```c title="exemplo.c"
    int main(void)
    {
        // Entrada:

        int a = 0;
        int b = 0;

        // Saída:

        int resultado = a + b;

        printf("%d + %d = %d\n", a, b, resultado);

        return 0;
    }
    ```

### Comentários

Um comentário é um texto que existe apenas para quem **lê** o código, não para o computador. O compilador simplesmente **ignora** tudo o que está dentro de um comentário, como se ele nem estivesse ali.

Em C, existem duas formas de escrever comentários:

```c
// Isso é um comentário de uma linha só.

/*
Isso é um comentário
que pode ocupar
várias linhas.
*/
```

Comentários servem para explicar o **porquê** de alguma parte do código, ou para deixar anotações para você mesmo (ou para quem for ler seu código depois). Teste o código a seguir, depois **apague** a linha do comentário e rode de novo - você vai ver que nada muda na execução:

```c
#include <stdio.h>

int main(void)
{
    // Essa linha só existe para explicar o próximo printf, o compilador a ignora.
    printf("Olá, Mundo!\n");

    return 0;
}
```

Agora, faça o oposto: pegue uma linha de código de verdade, como o `printf`, e coloque ela dentro de `/* */` ou depois de `//`:

```c
#include <stdio.h>

int main(void)
{
    /* printf("Olá, Mundo!\n"); */
    // printf("Isso é um comentário!\n");

    return 0;
}
```

Rode o programa de novo. Percebeu que ambos os `printf` não é mais executado? Isso porque, para o compilador, aquela linha deixou de existir. Esse é um uso bem comum de comentários no dia a dia: **desativar temporariamente** um trecho de código, sem precisar apagá-lo — útil quando você está testando algo.

Voltando aos exercícios: é exatamente esse **comentário de uma linha** (`//`) que vamos usar para marcar onde fica a **entrada** e a **saída** de cada exercício.

## Prevendo a Saída

> Operações aritméticas; o que acontece quando misturamos `int` e `double`; ordem das operações.

Leia o código a seguir e, **antes de compilar**, anote o que você acha que cada `printf` vai imprimir:

```c title="testes.c"
#include <stdio.h>

int main(void)
{
    printf("1) %d\n", 7 / 2 * 2);
    printf("2) %f\n", 7 / 2 * 2.0);
    printf("3) %f\n", 7 / 2.0 * 2);
    printf("4) %d\n", -7 / 2);
    printf("5) %d\n", -7 % 2);

    int a = 2 + 3 * 4 % 5 - 1;
    printf("6) %d\n", a);

    double media = (3 + 4) / 2;
    printf("7) %.1f\n", media);

    int inteiro = 9.99;
    printf("8) %d\n", inteiro);

    char letra = 'A' + 2;
    printf("9) %c %d\n", letra, letra);

    int x = 17;
    x = x / 5 * 5 + x % 5;
    printf("10) %d\n", x);

    return 0;
}
```

Depois, compile, rode e compare com as suas previsões. Tente entender o por quê da suas previsões estarem erradas.

??? dica "Dica 1"

    O **tipo** do resultado depende dos **tipos dos números** da operação, e a conta é feita **da esquerda para a direita**.

??? dica "Dica 2"

    Lembre-se de que a divisão de inteiros é **truncada**. Teste a relação `dividendo = quociente * divisor + resto` com os valores `-7` e `2`.

??? dica "Dica 3: Char e Módulo"

    Lembre-se de que o `char` é um número e de que o módulo (`%`) tem a mesma prioridade da multiplicação e da divisão.

??? resposta

    ```
    1) 6
    2) 6.000000
    3) 7.000000
    4) -3
    5) -1
    6) 3
    7) 3.0
    8) 9
    9) C 67
    10) 17
    ```

    1. `7 / 2` é uma divisão entre inteiros, então vale `3` (truncado). Depois, `3 * 2` vale `6`.
    2. A conta continua da esquerda para a direita: `7 / 2` ainda é inteira e vale `3`. Só depois o `3` é multiplicado por `2.0`, resultando em `6.0`. O `.0` chegou **tarde demais** para salvar a divisão.
    3. Agora `7 / 2.0` já é uma divisão **real**, vale `3.5`, e `3.5 * 2` vale `7.0`.
    4. A divisão de inteiros é truncada **em direção ao zero**: `-3.5` vira `-3`, e não `-4`.
    5. O resto precisa manter a relação `dividendo = quociente * divisor + resto`: `-7 = (-3) * 2 + (-1)`. Em C, o sinal do resto é o **mesmo sinal do dividendo**.
    6. Como `*` e `%` têm a mesma prioridade, são feitos da esquerda para a direita: `3 * 4` vale `12`, `12 % 5` vale `2`, depois `2 + 2 - 1` vale `3`.
    7. `(3 + 4) / 2` é uma divisão entre inteiros (`7 / 2`), que vale `3`. Só depois o `3` é convertido para `double`, e não o contrário. Declarar a variável como `double` **não** muda a divisão.
    8. Ao guardar um `double` em um `int`, a parte depois da vírgula é **descartada** (truncada, não arredondada). Por isso o resultado é `9`, e não `10`.
    9. `'A'` vale `65`, então `'A' + 2` vale `67`. O `%c` mostra esse valor como letra (`C`), e o `%d`, como número.
    10. Isso é a relação `dividendo = quociente * divisor + resto` escrita em C: `17 / 5` vale `3`, `3 * 5` vale `15`, `17 % 5` vale `2` e `15 + 2` vale `17`. O valor de `x` não mudou.

## Troca de Valores

> Atribuição de variáveis.

Crie um programa que **troque** os valores das variáveis `a` e `b`. Exiba os valores **antes** e **depois** da troca.

```c title="troca.c"
#include <stdio.h>

int main(void)
{
    // Entrada:

    int a = 3;
    int b = 8;

    // Saída:

    return 0;
}
```

=== "Teste 1"

    ```c title="Entrada"
    int a = 3;
    int b = 8;
    ```

    ```console title="Saída"
    $ ./troca
    Antes:  a = 3 e b = 8
    Depois: a = 8 e b = 3
    ```

=== "Teste 2"

    ```c title="Entrada"
    int a = 2;
    int b = 2;
    ```

    ```console title="Saída"
    $ ./troca
    Antes:  a = 2 e b = 2
    Depois: a = 2 e b = 2
    ```

??? dica

    Tente o jeito mais "óbvio": `a = b;` seguido de `b = a;`. Qual é o resultado? Por quê?

??? resposta

    O jeito "óbvio" não funciona: depois de `a = b;`, o valor `#!c 3` some e as duas variáveis passam a valer `#!c 8`. Ao executar `b = a;`, copiamos o `#!c 8` para `b`, que já valia `#!c 8`.

    A solução é guardar o valor antigo de `a` em uma **variável auxiliar** antes de sobrescrevê-lo:

    ```c title="troca.c"
    #include <stdio.h>

    int main(void)
    {
        // Entrada:

        int a = 3;
        int b = 8;

        // Saída:

        printf("Antes:  a = %d e b = %d\n", a, b);

        int auxiliar = a;
        a = b;
        b = auxiliar;

        printf("Depois: a = %d e b = %d\n", a, b);

        return 0;
    }
    ```

## Segundos em Horas, Minutos e Segundos

> Operações Aritméticas.

Crie um programa que receba uma quantidade de segundos e a converta para horas, minutos e segundos.

Não use valores mágicos, nomeie constantes de forma clara.

```c title="tempo.c"
#include <stdio.h>

int main(void)
{
    // Entrada:

    int total_segundos = 3725;

    // Saída:

    return 0;
}
```

=== "Teste 1"

    ```c title="Entrada"
    int total_segundos = 3725;
    ```

    ```console title="Saída"
    1h 2min 5s
    ```

=== "Teste 2"

    ```c title="Entrada"
    int total_segundos = 59;
    ```

    ```console title="Saída"
    0h 0min 59s
    ```

=== "Teste 3"

    ```c title="Entrada"
    int total_segundos = 7200;
    ```

    ```console title="Saída"
    2h 0min 0s
    ```

??? dica

    Primeiro descubra **quantas horas completas** cabem em `total_segundos` (qual operação ignora o que sobra?). Depois, pergunte-se: **o que sobrou**? (qual operação dá esse resto?).

??? resposta

    ```c title="tempo.c"
    # include <stdio.h>

    int main(void)
    {
        // Entrada:

        int total_segundos = 3725;

        // Saída:

        const int segundos_por_minuto = 60;
        const int segundos_por_hora = 3600;

        int horas = total_segundos / segundos_por_hora;
        int resto = total_segundos % segundos_por_hora;

        int minutos = resto / segundos_por_minuto;
        int segundos = resto % segundos_por_minuto;

        printf("%dh %dmin %ds\n", horas, minutos, segundos);

        return 0;
    }
    ```

    Usamos a **divisão truncada** para contar quantas unidades completas cabem, e o **módulo** para saber o que sobrou. Para `3725`:

    1. `3725 / 3600` vale `1` hora, e `3725 % 3600` sobra `125` segundos.
    2. `125 / 60` vale `2` minutos, e `125 % 60` sobra `5` segundos.

    Aqui, o truncamento da divisão de inteiros, que parecia um problema, é **exatamente o que queremos**.

## Maiúscula e Minúscula

Crie um programa que converta a letra `minuscula` para maiúscula, **sem usar** nenhuma função da Biblioteca Padrão. Assuma que a letra sempre é minúscula (não precisa tratar erros).

```c
#include <stdio.h>

int main(void)
{
    // Entrada:

    char minuscula = 'g';

    // Saída:

    return 0;
}
```

Para resolver esse exercícios, analise cuidadosamente a [Tabela ASCII](https://www.ascii-code.com/pt). Lembre-se de que os caracteres são representados como **números**.

**Não use valores mágicos**.

=== "Teste 1"

    ```c title="Entrada"
    char minuscula = 'g';
    ```

    ```console title="Saída"
    A maiúscula de g é G.
    ```

=== "Teste 2"

    ```c title="Entrada"
    char minuscula = 'z';
    ```

    ```console title="Saída"
    A maiúscula de z é Z.
    ```

??? dica

    Como o `char` é só um número, você pode **somar** e **subtrair** caracteres como qualquer outro inteiro. Por exemplo, `'A' + 2` vale `67`, que é o código de `'C'`.

??? resposta

    Podemos ver o valor decimal da letra `g` e `G` da seguinte forma:

    ```c
    printf("%c vale %d\n", 'g', 'G');
    printf("%c vale %d\n", 'G', 'G');
    ```

    ```
    g vale 103
    G vale 71
    ```

    A diferença é `#!c 103 - 71`, ou seja, `#!c 32`; note que ela é a mesma para qualquer par de letras, porque na [Tabela ASCII](https://www.ascii-code.com/pt) o alfabeto minúsculo está na mesma ordem do maiúsculo, só **deslocado**.

    Escrever `#!c 32` direto no código seria um valor mágico. Em vez disso, calculamos a diferença com os próprios caracteres:

    ```c
    #include <stdio.h>

    int main(void)
    {
        // Entrada:

        char minuscula = 'g';

        // Saída:

        const int diferenca = 'a' - 'A';

        char maiuscula = minuscula - diferenca;

        printf("A maiúscula de %c é %c.\n", minuscula, maiuscula);

        return 0;
    }
    ```

    O código agora se explica sozinho: a diferença entre uma minúscula e uma maiúscula é a distância entre `'a'` e `'A'`.

    Na prática, não usamos esse método para mudar uma letra minuscula para maiúscula. A Biblioteca Padrão oferece a função `toupper` no header `ctype.h`, que é usada da seguinte forma:

    ```c
    #include <stdio.h> // Para o printf

    #include <ctype.h> // Para o toupper

    int main(void)
    {
        // Entrada:

        char minuscula = 'g';

        // Saída:

        char maiuscula = toupper(minuscula);

        printf("A maiúscula de %c é %c.\n", minuscula, maiuscula);

        return 0;
    }
    ```

    Mesmo quando `minuscula` é `'G'`, por exemplo, a função `toupper` já trata esse caso e não muda o valor.

# Estruturas de Repetição

As estruturas de repetição são usadas para **repetir** um bloco de código enquanto uma condição for verdadeira.
Existem dois tipos de problema que pedem uma repetição:

- **Contagem conhecida**: sabemos quantas vezes repetir. Exemplo: somar os números de 1 a 100, ou mostrar a mensagem `#!c "Olá, Mundo"` 50 vezes.
- **Contagem desconhecida**: só sabemos **quando parar**. Exemplo: perguntar uma senha até o usuário acertar, ou descobrir em quantos meses uma poupança dobra de valor.

Copiar e colar o mesmo código várias vezes não é prático para o primeiro caso, e é impossível no segundo.

## `#!c while`

A estrutura de repetição `#!c while` é a mais importante: com ela conseguimos derivar o `#!c for` e `#!c do while`, que veremos na sequência. A sintaxe do `#!c while` é parecida com a do `#!c if`, só que o fluxo do programa **volta para a condição** ao final do bloco:

```c title="Modelo"
while (condição)
{
    // Roda enquanto "condição" for verdadeira.
}
```

```mermaid
flowchart LR
    A["Início"] --> B{"condição<br>verdadeira?"}
    B -- "Sim" --> C["Executa o bloco"]
    C --> B
    B -- "Não" --> D["Continua o programa"]
```

Cada vez que o bloco é executado, falamos que se passou uma **iteração**. Repare que a condição é verificada **antes de cada iteração, inclusive da primeira**. Se ela já começar falsa, o bloco **nunca roda**.

### Um problema de juros

Vamos começar com um problema onde não sabemos quantas repetições são necessárias: uma pessoa quer saber em **quantos meses** sua poupança **duplica de valor**. Essa poupança funciona no regime de **Juros Compostos**.

!!! nota "Revisão de Juros Compostos"

    Em uma aplicação de Juros Compostos, você deposita um valor inicial, que **rende** a cada período (como um mês) de acordo com uma taxa $i$. A ideia central é que **o rendimento de um mês** passa a fazer parte do valor que **rende no mês seguinte**, por isso o nome "composto": o juros também gera juros.

    Vamos pensar em uma aplicação de valor inicial R\$ 100 e taxa de 50% por mês. Chamamos de $M$ o valor acumulado **até certo mês**. Com isso, podemos escrever a relação do valor acumulado de um mês em relação ao passado da seguinte forma:

    $$
    \begin{aligned}
    M_0 &= 100 \\
    M_1 &= M_0 \times (1 + 0,5) = \textbf{150} \\
    M_2 &= M_1 \times (1 + 0,5) = \textbf{225} \\
    M_3 &= M_2 \times (1 + 0,5) = \textbf{337,5} \\
    \end{aligned}
    $$

    No nosso programa, a variável `arrecadado` vai ser o $M$, e atualizá-la a cada mês é exatamente a conta $M_n = M_{n-1} \times (1 + i)$ acima. Ou seja, o código **repete** essa conta, mês a mês, em vez de usar uma fórmula pronta.

O valor inicial da aplicação é de R\$ 1000 e ele rende a uma taxa de 10% ao mês; a meta é o **dobro** do valor inicial. Chamamos essas variáveis de: `valor_inicial`, `taxa` e `meta`, respectivamente. Como elas não vão mudar ao longo do programa, declaramos elas como `#!c const`. Ainda declaramos mais duas variáveis: uma para o valor `arrecadado` e outra para a quantidade de `meses` - que vamos usar mais para frente.

<!-- NOTE: Usar esses const pode confundir alguém que está começando? -->

```c
#include <stdio.h>

int main(void)
{
    const double taxa = 0.1;
    const double valor_inicial = 1000.0;
    const double meta = valor_inicial * 2.0;

    double arrecadado = valor_inicial;
    int meses = 0;

    // ...

    printf("Demorou %d meses para dobrar!\n", meses);

    return 0;
}
```

Mas como calculamos a quantidade de meses até a aplicação dobrar? Como vimos na revisão, podemos calcular o valor `arrecadado` de cada mês em relação ao anterior: no mês `#!c 0`, o valor `arrecadado` é o valor inicial da aplicação - por isso fazemos `#!c meses = 0` e `#!c arrecadado = valor_inicial`; para os próximos meses, o valor arrecadado **antigo** é multiplicado pelo fator de aumento (`#!c (1.0 + taxa)`) e armazenado de volta na mesma variável. Em C escrevemos isso assim:

```c hl_lines="3"
// ...

arrecadado = arrecadado * (1.0 + taxa);

// ...
```

Como a taxa de aumento é feita **a cada mês**, podemos **incrementar** a variável `meses` por um:

```c hl_lines="5"
// ...

arrecadado = arrecadado * (1.0 + taxa);

meses = meses + 1;

// ...
```

O problema não pediu, mas também vamos exibir esses valores que foram atualizados:

```c hl_lines="7"
// ...

arrecadado = arrecadado * (1.0 + taxa);

meses = meses + 1;

printf("Mês %d: R$ %.2f\n", meses, arrecadado);

// ...
```

Quantas vezes temos que fazer essas operações? É isso que queremos descobrir! Mas a única coisa que sabemos é a **condição de parada**: o valor `arrecadado` tem que dobrar, portanto, `arrecadado` tem que ser **menor que** o seu dobro - armazenado em `meta`. Lendo de outra forma: **enquanto** `arrecado` for **menor que** `meta`, atualizamos `arrecadado` e a quantidade de meses. Utilizamos o `#!c while` para fazer exatamente isso. Veja o código completo:

<!-- NOTE: Eu falei **como** calcular a quantidade de meses, mas não expliquei o **porque** tomamos essa decisão. Como o `while` nos ajuda a resolver esse problema? Eu tenho que deixar claro sua função. -->

```c hl_lines="14-20"
#include <stdio.h>

int main(void)
{
    const double taxa = 0.1;
    const double valor_inicial = 1000.0;
    const double meta = valor_inicial * 2.0;

    double arrecadado = valor_inicial;
    int meses = 0;

    while (arrecadado < meta)
    {
        arrecadado = arrecadado * (1.0 + taxa);
        meses = meses + 1;

        printf("Mês %d: R$ %.2f\n", meses, arrecadado);
    }

    printf("Demorou %d meses para dobrar!\n", meses);

    return 0;
}
```

Essa é a saída do programa:

```console hl_lines="10"
$ ./main
Mês 1: R$ 1100.00
Mês 2: R$ 1210.00
Mês 3: R$ 1331.00
Mês 4: R$ 1464.10
Mês 5: R$ 1610.51
Mês 6: R$ 1771.56
Mês 7: R$ 1948.72
Mês 8: R$ 2143.59
Demorou 8 meses para dobrar!
```

A tabela a seguir mostra o valor de `arrecadado` antes da iteração, o resultado da condição, o valor atualizado e o mês, respectivamente. Os valores estão arredondados em duas casas decimais.

| Iteração | `arrecadado` (antes) | `#!c arrecadado < meta`? | **`arrecadado` (depois)** | meses |
| :-: | :-: | :-: | :-: | :-: |
| 1 | `#!c 1000.0` | Sim, `#!c 1000.0 < 2000.0` | `#!c 1100.0` | 1 |
| 2 | `#!c 1100.0` | Sim, `#!c 1100.0 < 2000.0` | `#!c 1210.0` | 2 |
| 3 | `#!c 1210.0` | Sim, `#!c 1210.0 < 2000.0` | `#!c 1331.0` | 3 |
| ... | ... | ... | ... | ... |
| 7 | `#!c 1771.56` | Sim, `#!c 1771.56 < 2000.0` | `#!c 1948.72` | 7 |
| 8 | `#!c 1948.72` | Sim, `#!c 1948.72 < 2000.0` | **`#!c 2143.59`** | 8 |
| - | `#!c 2143.59` | **Não, `#!c 2143.59 < 2000.0`!** | **fim do loop (nada executado)** | 8 |

Na última linha, a condição é falsa e o bloco **não executa**; o programa segue para o `#!c printf` final.

!!! exemplo "Teste"

    Na variável `meta`, retire o `#!c * 2.0` e analise a saída do programa. Como `meta` passa a valer o `valor_inicial`, é mentira que `valor_inicial` é menor que o próprio `valor_inicial`. Portanto a condição falha e nenhuma iteração ocorre.

### Acumulador e contador

O programa tem duas variáveis que mudam a cada iteração, e que aparecem em quase toda repetição:

- `arrecadado` é um **acumulador**: ela guarda um resultado que vai sendo atualizado a cada iteração.
- `meses` é um **contador**: é um tipo de acumulador, mas que só registra **quantas iterações** já aconteceram.

!!! atenção

    No problema dos juros, a **condição** do `#!c while` depende do acumulador (`#!c arrecadado < meta`), mas sem sempre esse é o caso.

### Loop infinito

Vamos voltar nossa atenção para a solução, mas agora **sem atualizar** `arrecadado`:

```c hl_lines="16"
#include <stdio.h>

int main(void)
{
    const double taxa = 0.1;
    const double valor_inicial = 1000.0;
    const double fator_meta = 2.0;

    const double meta = valor_inicial * fator_meta;

    double arrecadado = valor_inicial;
    int meses = 0;

    while (arrecadado < meta)
    {
        // Remoção da atualização de arrecadado

        meses = meses + 1;

        printf("Mês %d: R$ %.2f\n", meses, arrecadado);
    }

    printf("Demorou %d meses para dobrar!\n", meses);

    return 0;
}
```

Como as variáveis que fazem parte da condição do `#!c while` **não são** atualizadas, `arrecadado` **sempre** será menor que `meta`. O vídeo a seguir demonstra como o programa se comporta:

???+ exemplo "Vídeo de Exemplo"

    <video class="so-claro" autoplay loop muted playsinline>
      <source src="../assets/videos/repeticao/loop-infinito-claro.webm" type="video/webm">
    </video>
    <video class="so-escuro" autoplay loop muted playsinline>
      <source src="../assets/videos/repeticao/loop-infinito-escuro.webm" type="video/webm">
    </video>

    O aviso que aparece ao compilar o programa é por devido ao não uso da variável `taxa`.

Como a condição **sempre é verdadeira**, o bloco de código não para de ser executado; com isso a variável `meses` é incrementada e a mensagem exibida inúmeras vezes. Damos o nome de **loop infinito** a essa falha, onde *loop*, do inglês "laço", se refere às estruturas de repetição, nesse caso o `#!c while`. Para terminar o programa, apertamos o atalho ++ctrl+c++.

#### Não aproximar da condição

Esquecer a atualização não é a única forma de cair em um loop infinito. Restaure a linha `#!c arrecadado = arrecadado * (1.0 + taxa);` e troque a taxa por `#!c 0.0`:

```c
const double taxa = 0.0;
```

Agora a atualização **existe**, mas ela multiplica `arrecadado` por `#!c 1.0`, que **não muda nada**. O valor fica preso em R\$ 1000, e a meta nunca é alcançada.

Para evitar esse erro, **toda iteração deve aproximar a condição de se tornar falsa**. Quando isso não está garantido pelos valores de entrada (como uma taxa zero ou negativa), o programa fica vulnerável a um loop infinito.

#### Condição frágil

<!-- TODO: Explicar condições frágeis -->

```c hl_lines="1"
while (arrecadado != meta)
{
    // ...
}
```

## Praticando o `#!c while`

### Soma de 1 a 100

<!-- NOTE: Os comentários deixam esse exercício **muito** fácil? -->

Agora resolva o seguinte problema: some os números de 1 a 100 usando o `#!c while`, isso é, calcule $1 + 2 + 3 + \dots + 99 + 100$. Esse problema mostra outra força das estruturas de repetição: repetir um trecho de código **uma quantidade conhecida de vezes**. No modelo a seguir, os comentários `#!c /* ... */` mostram o que precisa ser preenchido:

```c
#include <stdio.h>

int main(void)
{
    const int comeco = 1;
    const int fim = 100;

    int soma = /* ... */;

    /* ... */

    while (/* ... */)
    {
        /* ... */
    }

    printf("Soma dos números de %d a %d:\n", comeco, fim);
    printf("%d\n", soma);

    return 0;
}
```

Essa é a saída esperada:

```console
$ ./main
Soma dos números de 1 a 100:
5050
```

??? dica

    Identifique quem é o **acumulador** e quem é o **contador**. Qual deles aparece na condição do `#!c while`? E quando o contador deve **parar**: antes ou depois de chegar em `fim`?

    Se tiver dúvida sobre o valor inicial do acumulador, releia [Inicialização](./variaveis.md#inicializacao).

??? resposta

    Começamos pelas variáveis. A `soma` é o **acumulador**, e como não somamos nada ainda, ela começa em `#!c 0`. Se ela não fosse inicializada, guardaria **lixo de memória**, e o resultado final seria imprevisível. Já o contador, que percorre os números de `comeco` até `fim`, começa em `comeco`:

    ```c
    int soma = 0;

    int contador = comeco;
    ```

    Queremos que o `fim` **também seja somado**, então o `#!c while` deve rodar **enquanto** `contador` for **menor ou igual** a `fim`. Dentro do bloco, somamos o contador ao acumulador e **avançamos o contador** (sem essa atualização teríamos um loop infinito):

    ```c hl_lines="8 10 12 14 16"
    #include <stdio.h>

    int main(void)
    {
        const int comeco = 1;
        const int fim = 100;

        int soma = 0;

        int contador = comeco;

        while (contador <= fim)
        {
            soma = soma + contador;

            contador = contador + 1;
        }

        printf("Soma dos números de %d a %d:\n", comeco, fim);
        printf("%d\n", soma);

        return 0;
    }
    ```

### Um passo a menos

Volte à solução anterior e troque o `#!c <=` por `#!c <` na condição do `#!c while`. **Antes de rodar**, preveja qual será a saída.

??? dica

    Qual é o **último valor** que o contador assume agora? O `fim` ainda é somado?

??? resposta

    A saída é `4950`. Com o `#!c <`, o `#!c while` termina assim que `contador` vale `#!c 100`, então o último valor somado é `#!c 99`, e o `#!c 100` fica de fora: $5050 - 100 = 4950$.

    Esse erro é tão comum que tem nome: ***off-by-one***, do inglês "errado por um". Ele aparece sempre que confundimos "menor que" com "menor ou igual", e o programa **compila e roda sem nenhum aviso**, só entrega um resultado levemente errado.

## for

<!--TODO: Reestrutura de for
1. Definir o que é uma expressão (avaliada em um valor), comando e bloco
2. Partir do exercício de somar valores de 1 a 100 como motivador para explicar o `for`
3. Uso do `+=`, `-=`, `++` etc
4. Seção de exercícios
5. Continue e break
-->

Retomando a solução de [Soma de 1 a 100](#soma-de-1-a-100):

```c linenums="1" hl_lines="10 12 16"
#include <stdio.h>

int main(void)
{
    const int comeco = 1;
    const int fim = 100;

    int soma = 0;

    int contador = comeco;

    while (contador <= fim)
    {
        soma = soma + contador;

        contador = contador + 1;
    }

    printf("Soma dos números de %d a %d:\n", comeco, fim);
    printf("%d\n", soma);

    return 0;
}
```

Repare que os três elementos de uma repetição por contagem ficaram **espalhados** pelo código:

1. A **inicialização** do contador (`#!c int contador = comeco;`);
2. A **condição** (`#!c contador <= fim;`) e
3. A **atualização** (`#!c contador = contador + 1;`).

Como esse padrão é muito comum, o C oferece a estrutura de repetição `#!c for`, que os coloca **em uma única linha**. Compare o trecho do loop com o `#!c while` e o `#!c for`; perceba como os três elementos da repetição ficam juntos:

=== "Usando o `#!c while`"

    ```c hl_lines="3 5 9"
    // ...

    int contador = comeco;

    while (contador <= fim)
    {
        soma = soma + contador;

        contador = contador + 1;
    }

    // ...
    ```

=== "Usando o `#!c for`"

    ```c hl_lines="3"
    // ...

    for (int contador = comeco; contador <= fim; contador = contador + 1)
    {
        soma = soma + contador;
    }

    // ...
    ```

De uma forma mais genérica, o `#!c for` é possui essas partes:

```c title="Modelo"
for (init; cond; atua)
{
    // Roda enquanto cond for verdadeiro
}
```

Em *init* declaramos o contador, em *cond* colocamos a condição de parada e em *atua* atualizamos o contador - afim de aproximá-lo a condição de parada. Não separamos essas três partes com o ponto e vírgula (`#!c ;`) por acaso; mais para frente vamos ver o por quê.

### Nome do contador

Para que o `#!c for` não fique em uma linha muito grande, é comum nomear a variável do contador como **uma única letra** (como `i`, `j` e `k`).
Normalmente começamos do `i` e vamos até o `k`, dependendo do **nível de indentação** do `#!c for`, como no código a seguir:

<!-- TODO: Lembrar que a separação do `while` e `for` é por conveniência. Expressamos coisas diferentes com cada uma. -->

<!-- TODO: Falar sobre loops aninhados. -->

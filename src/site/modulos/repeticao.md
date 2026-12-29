# Estruturas de Repetição

As estruturas de repetição são usadas para **repetir** um bloco de código enquanto uma condição for verdadeira.
Existem dois tipos de problema que pedem uma repetição:

- **Contagem conhecida**: sabemos quantas vezes repetir. Exemplo: somar os inteiros de 1 a 100.
- **Contagem desconhecida**: só sabemos **quando parar**. Exemplo: descobrir em quantos meses uma poupança dobra de valor.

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
    C -- "volta" --> B
    B -- "Não" --> D["Continua o programa"]
```

Cada vez que o bloco é executado, falamos que se passou uma **iteração**. Repare que a condição é verificada **antes de cada iteração, inclusive da primeira**. Se ela já começar falsa, o bloco **nunca roda**.

O exemplo a seguir mostra a mensagem `#!c "Olá, Mundo"` dez vezes:

```c title="ola-mundo.c" hl_lines="12"
#include <stdio.h>

int main(void)
{
    const int total = 10;
    int contador = 1;

    while (contador <= total)
    {
        printf("Olá, Mundo!\n");

        contador = contador + 1;
    }

    return 0;
}
```

Pode parecer estranho fazer `#!c contador = contador + 1`, mas lembre-se que o símbolo de atribuição **copia** os valores da direita para esquerda. Dessa forma, a variável `contador` é **incrementada**, isso é, a cada iteração aumenta por `#!c 1`; o `#!c while` faz isso até que a condição `#!c contador <= total` de torne **falsa**, ou seja, quando contador for maior que `#!c 10` (que no caso é quando `contador` vale `#!c 11`). Como a variável `contador` é aquela que tem a capacidade de **parar** o loop, chamamos ela de **variável de controle**.

### Um problema de juros

Agora vamos ver um problema onde não sabemos quantas repetições são necessárias: uma pessoa quer saber em **quantos meses** sua poupança **duplica de valor**. Essa poupança funciona no regime de **Juros Compostos**.

!!! info "Revisão de Juros Compostos"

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

O valor inicial da aplicação é de R\$ 1000 e ele rende a uma taxa de 10% ao mês; a meta é o **dobro** do valor inicial. Chamamos essas variáveis de: `valor_inicial`, `taxa` e `meta`, respectivamente. Como elas não vão mudar ao longo do programa, declaramos elas como `#!c const`. Ainda declaramos mais duas variáveis, essas que vão mudar: uma para o valor `arrecadado` e outra para a quantidade de `meses` - que vamos usar mais para frente.

```c title="juros.c"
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

Como vimos na revisão, podemos calcular o valor `arrecadado` de cada mês em relação ao anterior: no mês `#!c 0`, o valor `arrecadado` é o valor inicial da aplicação - por isso fazemos `#!c meses = 0` e `#!c arrecadado = valor_inicial`; para os próximos meses, o valor arrecadado **antigo** é multiplicado pelo fator de aumento (`#!c (1.0 + taxa)`) e armazenado de volta na mesma variável. Em C escrevemos isso assim:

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

Quantas vezes temos que fazer essas operações? É isso que queremos descobrir! Mas a única coisa que sabemos é a **condição para continuar**: o valor `arrecadado` tem que dobrar, portanto, `arrecadado` tem que ser **menor que** o seu dobro - armazenado em `meta`. Lendo de outra forma: **enquanto** `arrecado` for **menor que** `meta`, atualizamos `arrecadado` e a quantidade de meses. Utilizamos o `#!c while` para fazer exatamente isso. Veja o código completo:

```c title="juros.c" hl_lines="12-18"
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

```console title="Saída" hl_lines="10"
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


A tabela a seguir mostra: o valor de `arrecadado` - antes da iteração, o resultado da condição, o valor atualizado e o mês, respectivamente. Os valores estão arredondados em duas casas decimais.

| Iteração | `arrecadado` (antes) | `#!c arrecadado < meta`? | **`arrecadado` (depois)** | meses |
| :-: | :-: | :-: | :-: | :-: |
| 1 | `#!c 1000.00` | Sim, `#!c 1000.00 < 2000.00` | `#!c 1100.00` | 1 |
| 2 | `#!c 1100.00` | Sim, `#!c 1100.00 < 2000.00` | `#!c 1210.00` | 2 |
| 3 | `#!c 1210.00` | Sim, `#!c 1210.00 < 2000.00` | `#!c 1331.00` | 3 |
| ... | ... | ... | ... | ... |
| 7 | `#!c 1771.56` | Sim, `#!c 1771.56 < 2000.00` | `#!c 1948.72` | 7 |
| 8 | `#!c 1948.72` | Sim, `#!c 1948.72 < 2000.00` | **`#!c 2143.59`** | 8 |
| - | `#!c 2143.59` | **Não, `#!c 2143.59 < 2000.00`!** | **fim do loop (nada executado)** | 8 |

Na última linha, a condição é falsa e o bloco **não executa**; o programa segue para o `#!c printf` final.

!!! exemplo "Teste"

    Na variável `meta`, retire o `#!c * 2.0` e analise a saída do programa. Como `meta` passa a valer o `valor_inicial`, é mentira que `valor_inicial` é menor que o próprio `valor_inicial`. Portanto a condição falha e nenhuma iteração ocorre.

### Acumulador e contador

O programa tem duas variáveis que mudam a cada iteração, e que aparecem em quase toda repetição:

- `arrecadado` é um **acumulador**: ela guarda um resultado que vai sendo atualizado a cada iteração.
- `meses` é um **contador**: é um tipo de acumulador, mas que só registra **quantas iterações** já aconteceram.

!!! info "Variáveis de controle"

    Quando imprimimos a mensagem ["Olá, Mundo!" dez vezes](#while) usando o `#!c while`, disse que `contador` era a **variável de controle**; desta vez a variável `arrecadado` faz essa função, já que a **condição** do `#!c while` **depende** do acumulador (`#!c arrecadado < meta`).

### Loop infinito

Vamos voltar nossa atenção para a solução, mas agora **sem atualizar** `arrecadado`:

```c title="juros" hl_lines="16"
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

Como a condição **sempre é verdadeira**, o bloco de código não para de ser executado; com isso a variável `meses` é incrementada e a mensagem exibida inúmeras vezes. Damos o nome de **loop infinito** a essa falha, onde _loop_, do inglês "laço", se refere às estruturas de repetição, nesse caso o `#!c while`. Para terminar o programa, apertamos o atalho ++ctrl+c++.

!!! nota "Loops ou Laços?"

    Os _loops_ são comulmente chamados de **laços de repetição** em português. Eu prefiro o termo _loop_ - já que passa a ideia de algo "cíclico", que "dá voltas", por isso foi usar esse termo ao longo do curso.


#### Não aproximar da condição

Esquecer a atualização não é a única forma de cair em um loop infinito. Restaure a linha `#!c arrecadado = arrecadado * (1.0 + taxa);` e troque a taxa por `#!c 0.0`:

```c
const double taxa = 0.0;
```

Agora a atualização **existe**, mas ela multiplica `arrecadado` por `#!c 1.0`, que **não muda nada**. O valor fica preso em R\$ 1000, e a meta nunca é alcançada.

Para evitar esse erro, **toda iteração deve aproximar a condição de se tornar falsa**. Quando isso não está garantido pelos valores de entrada (como uma taxa zero ou negativa), o programa fica vulnerável a um loop infinito.

#### Condição frágil

Mesmo que o valor **se aproxime** da meta a cada iteração, o loop ainda pode não terminar. Volte a taxa para `#!c 0.1` e troque apenas o operador da condição, de `#!c <` para `#!c !=`:

```c hl_lines="1"
while (arrecadado != meta)
{
    arrecadado = arrecadado * (1.0 + taxa);
    meses = meses + 1;

    printf("Mês %d: R$ %.2f\n", meses, arrecadado);
}
```

A nova condição parece fazer sentido, porque podemos lê-la como "repita enquanto o valor arrecadado for **diferente** da meta". **Antes de rodar**, volte à tabela de iterações e tente prever em qual mês o programa para.

A resposta é que ele **não para**. Esse é um trecho da saída, que você pode interromper com ++ctrl+c++:

```console
Mês 7: R$ 1948.72
Mês 8: R$ 2143.59
Mês 9: R$ 2357.95
Mês 10: R$ 2593.74
```

Do mês 7 para o mês 8, o valor foi de R\$ 1948,72 para R\$ 2143,59, ou seja, ele **pulou** a meta de R\$ 2000. Como `arrecadado` nunca fica exatamente igual a `meta`, a condição `#!c arrecadado != meta` continua verdadeira. Com o `#!c <` isso não acontece, porque a condição fica falsa ao **alcançar** a meta ou **passar** dela.

Chamamos de **condição frágil** aquela que só encerra o loop se o valor acertar **exatamente** o ponto de parada.

!!! info "Uso da desigualdade"

    O `#!c !=` não é proibido. Ele funciona bem quando o valor não tem como pular o ponto de parada, como em um contador inteiro que avança de 1 em 1. No geral, é preverível usar a desigualdade apenas quando necessário; use **condições mais fortes**.

## Praticando o `#!c while`

### Soma de 1 a 100

Agora resolva o seguinte problema: some os números de 1 a 100 usando o `#!c while`, isso é, calcule $1 + 2 + 3 + \dots + 99 + 100$. Esse problema mostra outra força das estruturas de repetição: repetir um trecho de código **uma quantidade conhecida de vezes**. No modelo a seguir, os comentários `#!c /* ... */` mostram o que precisa ser preenchido:

```c title="soma.c"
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

    ```c title="soma.c" hl_lines="8 10 12 14 16"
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

```c title="soma.c" linenums="1" hl_lines="10 12 16"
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

1. A **inicialização** do contador - que é a variável de controle: `#!c int contador = comeco`;
2. A **condição**: `#!c contador <= fim`; e
3. A **atualização**: `#!c contador = contador + 1`.

Como esse padrão é muito comum, o C oferece a estrutura de repetição `#!c for`, que é basicamente um `#!c while` com os três elementos **em uma única linha**. Compare o trecho do loop com o `#!c while` e o `#!c for`:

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

### Nome do contador

Para que o `#!c for` não fique em uma linha muito grande, é comum nomear a variável do contador com **uma única letra**, como `i`.

Ainda há duas mudanças que são muito usadas. A primeira é começar o contador em `#!c 0` (motivo que ficará claro em [Arrays](./arrays.md)) e, portanto, trocar o `#!c <=` por `#!c <`. A segunda é usar outra sintaxe para incrementar o `i`, que é `#!c i += 1`:

```c title="ola-mundo.c"
#include <stdio.h>

int main(void)
{
    const int total = 10;

    for (int i = 0; i < total; i += 1)
    {
        printf("Olá, Mundo!\n");
    }

    return 0;
}
```

Nesse problema, essas mudanças são estéticas, mas são as formas mais usadas.

!!! dica "Simplificando ainda mais"

    Ainda é possível usar `#!c i++` como substituto de `#!c i += 1` e `#!c i = i + 1`. Ao longo do curso usarei o `#!c i += 1` com mais frequência.

## Loops aninhados

<!-- TODO: Será que eu faço um vídeo explicando laços aninhados com um debugger no VS Code? -->

Um loop também pode ser colocado **dentro de outro**, e chamamos isso de **loops aninhados** (ou laços aninhados). O de fora é o loop **externo** e o de dentro é o **interno**:

```c title="aninhados.c"
#include <stdio.h>

int main(void)
{
    const int total_externo = 2;
    const int total_interno = 3;

    for (int i = 0; i < total_externo; i += 1)
    {
        for (int j = 0; j < total_interno; j += 1)
        {
            printf("i = %d, j = %d\n", i, j);
        }
    }

    return 0;
}
```

```console title="Saída"
$ ./aninhados
i = 0, j = 0
i = 0, j = 1
i = 0, j = 2
i = 1, j = 0
i = 1, j = 1
i = 1, j = 2
```

Repare que o `j` passa por todos os seus valores enquanto o `i` fica parado. Isso acontece duas vezes, com o `#!c 0` e `#!c 1`, porque o loop interno é o **bloco** do loop externo. Ou seja, **para cada** iteração do externo (em `i`), o interno começa do zero e vai até o final.

### O nível vem do escopo, não da indentação

Como em [Variávis](./variaveis.md#escopos), chamamos de **escopo** o trecho de código entre um par de chaves (`{}`). O **nível** de um loop é definido por quantos loops têm as chaves **em volta** dele. Normalmente começamos os contadores no `i` e vamos até o `k`, seguindo esses níveis:

```c title="niveis.c"
#include <stdio.h>

int main(void)
{
    for (int i = 0; i < 1; i += 1) // Nível 1
    {
        for (int j = 0; j < 2; j += 1) // Nível 2
        {
            for (int k = 0; k < 3; k += 1) // Nível 3
            {
                printf("Olá, Mundo!\n");
            }
        }
    }

    return 0;
}
```

A indentação ajuda **quem lê**, mas o compilador a ignora, assim como vimos no [`#!c if` sem chaves](./condicionais.md#if-e-else-sem). No trecho a seguir, o segundo `#!c for` **parece** estar dentro do primeiro:

```c title="Indentação enganosa"
for (int i = 0; i < 2; i += 1)
{
    printf("Primeiro loop\n");
}
    for (int j = 0; j < 3; j += 1)
    {
        printf("Segundo loop\n");
    }
```

```console title="Saída"
Primeiro loop
Primeiro loop
Segundo loop
Segundo loop
Segundo loop
```

As chaves do primeiro loop fecham **antes** de o segundo começar, por isso eles não estão aninhados. Os dois são de nível 1, um depois do outro, e o segundo também poderia usar o `i`.

### Variáveis fora do escopo

Uma variável só existe dentro do escopo em que foi declarada, e isso inclui os escopos que estão **dentro** dele. É por isso que o loop interno consegue usar o `i`. O contrário não vale, porque o `j` deixa de existir quando o loop dele termina. O contador declarado no `#!c for` pertence somente àquele `#!c for`.

```c title="escopo.c" hl_lines="11 14"
#include <stdio.h>

int main(void)
{
    for (int i = 0; i < 2; i += 1)
    {
        for (int j = 0; j < 3; j += 1)
        {
            printf("i = %d, j = %d\n", i, j); // Ok
        }
        printf("j terminou em %d\n", j); // Erro
    }

    printf("i terminou em %d\n", i); // Erro

    return 0;
}
```

```ansi-color title="Saída"
$ gcc -Wall -o escopo escopo.c
[01mescopo.c:[m In function ‘[01mmain[m’:
[01mescopo.c:11:38:[m [01;31merror: [m‘[01mj[m’ undeclared (first use in this function)
   11 |         printf("j terminou em %d\n", [01;31mj[m); // Erro
      |                                      [01;31m^[m
[01mescopo.c:11:38:[m [01;36mnote: [meach undeclared identifier is reported only once for each function it appears in
[01mescopo.c:14:34:[m [01;31merror: [m‘[01mi[m’ undeclared (first use in this function)
   14 |     printf("i terminou em %d\n", [01;31mi[m); // Erro
      |                                  [01;31m^[m
```

A mensagem `‘j’ undeclared` significa que, naquela linha, o compilador não conhece nenhuma variável com o nome `j`.

Se precisar de um valor **depois** do loop, declare a variável **antes** dele. Faremos isso a seguir para contar as iterações.

### Quantas iterações acontecem?

Vamos declarar um contador **fora** dos dois loops e incrementá-lo **dentro** do loop mais interno:

```c title="contar.c" hl_lines="8 14 18"
#include <stdio.h>

int main(void)
{
    const int total_externo = 2;
    const int total_interno = 3;

    int iteracoes = 0;

    for (int i = 0; i < total_externo; i += 1)
    {
        for (int j = 0; j < total_interno; j += 1)
        {
            iteracoes += 1;
        }
    }

    printf("Iterações do loop interno: %d\n", iteracoes);

    return 0;
}
```

```console title="Saída"
$ ./contar
Iterações do loop interno: 6
```

São `#!c 3` iterações internas para cada uma das `#!c 2` externas, ou seja, $2 \times 3 = 6$. Para descobrir o total sem rodar o programa:

- **Loops aninhados** multiplicam. No `niveis.c` temos $1 \times 2 \times 3 = 6$ mensagens.
- **Loops um depois do outro** somam. No exemplo da indentação enganosa temos $2 + 3 = 5$ mensagens.

!!! atenção

    A multiplicação só vale quando o loop interno repete **sempre a mesma quantidade**. Se a condição dele for `#!c j <= i`, com `i` indo de `#!c 0` a `#!c 2`, ele repete 1, 2 e 3 vezes. Nesse caso, some as repetições, $1 + 2 + 3 = 6$.

### Erros de digitação comuns

???+ info "Código de `aninhados.c`"

    ```c title="aninhados.c"
    #include <stdio.h>

    int main(void)
    {
        const int total_externo = 2;
        const int total_interno = 3;

        for (int i = 0; i < total_externo; i += 1)
        {
            for (int j = 0; j < total_interno; j += 1)
            {
                printf("i = %d, j = %d\n", i, j);
            }
        }

        return 0;
    }
    ```

Como as linhas dos dois loops são muito parecidas, é fácil trocar uma letra. Faça cada alteração abaixo no `aninhados.c`, **uma por vez**, e tente prever a saída antes de rodar. Se o programa não parar, use ++ctrl+c++.

| Erro | O que deveria ser | O que acontece |
| :- | :- | :- |
| `#!c i += 1` no loop interno | `#!c j += 1` | O `j` nunca muda, então o loop interno não termina. |
| `#!c i < total_interno` no loop interno | `#!c j < total_interno` | A condição não depende do `j`, então o loop interno não termina. |
| `#!c j < total_externo` | `#!c j < total_interno` | O programa termina, mas faz 4 iterações em vez de 6. |

O último é o mais difícil de perceber, porque o programa parece funcionar. Com a `-Wall`, o GCC só avisa que `total_interno` não foi usada, e nem esse aviso apareceria se a constante fosse usada em outro lugar. Calcular o total de iterações antes de rodar ajuda a encontrá-lo.

#### Ponto e vírgula depois do `#!c for`

Um `#!c ;` logo depois dos parênteses cria um loop com o **corpo vazio**:

```c hl_lines="1"
for (int j = 0; j < 3; j += 1); // Repete 3 vezes sem fazer nada
{
    printf("Olá, Mundo!\n"); // Roda uma única vez
}
```

O bloco entre chaves deixa de pertencer ao `#!c for`, por isso a mensagem aparece só uma vez. Aqui a `-Wall` ajuda, com o aviso `-Wmisleading-indentation`. Se o bloco usasse o `j`, o programa nem compilaria, porque o `j` estaria fora do escopo.

#### O mesmo nome nos dois loops

```c hl_lines="3"
for (int i = 0; i < total_externo; i += 1)
{
    for (int i = 0; i < total_interno; i += 1)
    {
        printf("i = %d\n", i);
    }
}
```

Esse código compila, mas agora existem **duas variáveis** diferentes chamadas `i`. Dentro do loop interno, o nome se refere à mais próxima, e a externa fica **escondida**. Por isso, use um nome para cada nível.

!!! dica

    A flag `-Wshadow`, que não faz parte da `-Wall`, avisa quando uma variável esconde outra.

### Exercício: Tabuada

Implemente um programa que exiba a tabuada do `#!c 1` até `#!c total_tabuadas`, que no exemplo vai de `#!c 1` até `#!c 3`:

```c title="tabuada.c"
#include <stdio.h>

int main(void)
{
    const int total_tabuadas = 3;
    const int total_linhas = 10;

    for (/* ... */)
    {
        /* ... */
        for (/* ... */)
        {
            /* ... */
        }
        /* ... */
    }

    return 0;
}
```

Essa é a saída esperada:

```console title="Saída"
$ ./tabuada
== Tabuada do 1 ==
1 * 1 = 1
1 * 2 = 2
1 * 3 = 3
1 * 4 = 4
1 * 5 = 5
1 * 6 = 6
1 * 7 = 7
1 * 8 = 8
1 * 9 = 9
1 * 10 = 10

== Tabuada do 2 ==
2 * 1 = 2
2 * 2 = 4
2 * 3 = 6
2 * 4 = 8
2 * 5 = 10
2 * 6 = 12
2 * 7 = 14
2 * 8 = 16
2 * 9 = 18
2 * 10 = 20

== Tabuada do 3 ==
3 * 1 = 3
3 * 2 = 6
3 * 3 = 9
3 * 4 = 12
3 * 5 = 15
3 * 6 = 18
3 * 7 = 21
3 * 8 = 24
3 * 9 = 27
3 * 10 = 30
```

!!! dica

    Note que a primeira coluna de cada tabuada possui o **mesmo valor**, e apenas a segunda coluna vai alterando de `#!c 1` até `#!c 10`.

??? resposta

    ```c title="tabuada.c"
    #include <stdio.h>

    int main(void)
    {
        const int total_tabuadas = 3;
        const int total_linhas = 10;

        for (int i = 1; i <= total_tabuadas; i += 1)
        {
            printf("== Tabuada do %d ==\n", i);

            for (int j = 1; j <= total_linhas; j += 1)
            {
                int produto = i * j; // (1)!

                printf("%d * %d = %d\n", i, j, produto);
            }

            printf("\n");
        }

        return 0;
    }
    ```

    1. Essa é uma **variável auxilar**: utilizei ela para dar um nome à multiplicação `#!c i * j`, mas você poderia ter colocado direto no `printf` sem problema.

    Na resposta, a variável de controle `i` indica a primeira coluna e a `j` a segunda. Após exibir a mensagem `#!c "== Tabuada do %d ==\n"`, o código entra no segundo `#!c for`; aqui a variável `i` continuará a mesma, enquanto `j` será atualizada dentro do loop - é isso que causa o efeito de "congelamento" da primeira coluna de uma tabuada. Após o `printf` final, `i` é incrementado por `#!c 1` e o loop continua até `total_tabuadas`.

<!-- TODO: (2) como a ordem importa, mostrar como trocar as linhas dos for e alterar um pouco o texto faz a tabuada ser exibida na horizontal. -->

## Próximo Módulo

Ainda nos falta ver mais uma estrutura de repetição, que também é muito parecida com o `#!c while`: o `#!c do while`. Em [Leitura](./leitura.md), vamos ver como usar esse tipo de loop para, finalmente, **ler dados dos usuários** - o que tornará nossos programas mais dinâmicos. Mas antes, devemos entender melhor oque **armazenar** valores na **memória do computador** realmente significa.

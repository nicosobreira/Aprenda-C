# Arrays

<!-- TODO: Mudar o nome dessa módulo para `Arrays`. Deixar claro que um array é uma lista com valores **finitos** e que não pode aumentar. -->

Até agora, quando precisávamos armazenar informações, criamos variáveis _individuais_ para cada dado: uma variável para a idade, outra para a nota de uma prova ou para o saldo de uma conta. Mas pense em uma situação em que tenhamos que **agrupar valores do mesmo tipo**, como na hora de calcular a **média de temperatura** nos dias úteis da **semana** ou a média das notas de uma sala, como faríamos isso? Nesse módulo veremos os **arrays** (também chamados de **vetores**), que nos possibilitam **agrupar vários valores do mesmo tipo em um único nome**.

## O Problema

Vamos pensar no problema de calcular a média da temperatura nos dias úteis na semana. Com o que vimos até agora, criamos 5 variáveis para armazenar as temperaturas ao longo dos dias e calculamos a média ao final:

```c
#include <stdio.h>

int main(void)
{
    double temperatura_1 = 20.0;
    double temperatura_2 = 21.0;
    double temperatura_3 = 22.0;
    double temperatura_4 = 23.0;
    double temperatura_5 = 24.0;

    double media = (temperatura_1 + temperatura_2 + temperatura_3 + temperatura_4 + temperatura_5) / 5.0;

    printf("A média de temperatura é %f°C\n", media);

    return 0;
}
```

> Ufa! Cansei os dedos de tanto digitar!

O tamanho do código é um problema, mas o mais importante é não conseguir **expandir o cálculo da média para mais dias** - como aumentar para 7 ou 30 - de maneira simples.

A seguir, veremos como as listas são declaradas e como as usamos para resolver esse problema.

## Declaração e Acesso

Para declarar uma lista em C, informamos o **tipo** dos elementos, o **nome** da lista e, entre colchetes (`[]`), a **quantidade de elementos** que ela poderá guardar.

```c
double temperaturas[5];
```

A declaração acima reserva _espaço na memória_ para guardar exatamente 5 números do tipo `#!c double` na variável `temperaturas`. Já a declaração abaixo guarda 10 valores do tipo `#!c int` na variável `idades`:

```c
int idades[10];
```

### Acessando os Elementos pelo Índice

Cada posição dentro de uma lista é identificada por um número chamado de **índice**. Em C (e na maioria das linguagens de programação), os índices das listas **sempre começam no número 0**. Se declaramos uma lista com 3 elementos, os seus índices válidos serão: `0`, `1`, `2` (**não teremos um índice `3`**).

Podemos **alterar** o valor de índice `1` (posição 2) da lista `temperaturas` da seguinte forma:

```c hl_lines="3"
double temperaturas[5];

temperaturas[1] = 21.0;
```

Já para **ler** esse mesmo valor fazemos:

```c hl_lines="5"
double temperaturas[5];

temperaturas[1] = 21.0;

printf("A temperatura do 2º dia foi: %gºC\n", temperaturas[1]);
```

Agora reescrevendo no problema:

```c
#include <stdio.h>

int main(void)
{
    double temperaturas[5];

    temperaturas[0] = 20.0;
    temperaturas[1] = 21.0;
    temperaturas[2] = 22.0;
    temperaturas[3] = 23.0;
    temperaturas[4] = 24.0;

    double media = (temperaturas[0] + temperaturas[1] + temperaturas[2] + temperaturas[3] + temperaturas[4]) / 5.0;

    printf("A média de temperatura é %g°C\n", media);

    return 0;
}
```

O mais estranho é que a linguagem C **não verifica** se um índice está dentro do array. Olhe a saída do `gcc` com e sem as flags de aviso no código a seguir, que altera e lê o valor de índice `9` mas não mostra nada:

```c title="Código"
#include <stdio.h>

int main(void)
{
    int idades[3];

    idades[9] = 18;

    printf("A décima idade não existe, mas seu valor é: %d\n", idades[9]);

    return 0;
}
```

=== "Com flags de aviso"

    ```console title="Compilação"
    $ gcc -Wall -Wextra -o main main.c
    $ ./main
    A décima idade não existe, mas seu valor é: 18
    ```

=== "Sem as flags"

    ```console title="Compilação"
    $ gcc -o main main.c
    $ ./main
    A décima idade não existe, mas seu valor é: 18
    ```

Essa é uma particularidade do **compilador** - o erro está no código, é só o `gcc` que não o "vê". Mais para frente veremos como contornar essa limitação.

## Inicialização

Assim como variáveis normais, se você declarar uma lista e não atribuir valores aos seus elementos, ela conterá **valores aleatórios** (o "lixo de memória").

Podemos inicializar os elementos um por um (como vimos na seção acima) ou todos juntos no momento da declaração da lista, usando da seguinte sintaxe.

```c
double temperaturas[3] = {20.0, 21.0, 22.0};
```

Também é possível inicializar **todos os elementos com zero**, com o seguinte atalho:

```c
int idades[5] = {0};
```

!!! nota

    Quando você fornece menos valores do que o tamanho total da lista, o compilador preenche automaticamente as posições restantes com `0`.

Ao declarar os elementos com as chaves (`{}`), é possível **omitir o tamanho** da lista entre os colchetes, já que o compilador consegue descobrir ele automaticamente:

```c
double temperaturas[] = {20.0, 21.0, 22.0, 23.0, 24.0, 25.0, 26.0};
```

Reescrevendo no problema, temos:

```c
#include <stdio.h>

int main(void)
{
    double temperaturas[5] = {20.0, 21.0, 22.0, 23.0, 24.0};

    double media = (temperaturas[0] + temperaturas[1] + temperaturas[2] + temperaturas[3] + temperaturas[4]) / 5.0;

    printf("A média de temperatura é %f°C\n", media);

    return 0;
}
```

## Percorrendo uma Lista com `for`

A verdadeira força das listas surge quando as combinamos com **estruturas de repetição**. Em vez de acessar cada posição manualmente, usamos a variável de controle do `for` como o **índice** da lista.

Podemos aplicar isso na hora em que calculamos a média. Veja:

```c
#include <stdio.h>

int main(void)
{
    double temperaturas[3] = {20.0, 21.0, 22.0};

    double soma = 0;

    for (int i = 0; i < 3; i++)
    {
        soma += temperaturas[i];
    }

    double media = soma / 3.0;

    printf("A média de temperatura é %f°C\n", media);

    return 0;
}
```

Somamos os três elementos da lista `temperaturas` usando um `#! for` loop: declaramos uma variável chamada `i` que serve como o **índice** da lista; depois, verificamos se `i` é estritamente menor que 3, ou seja, o tamanho da lista. Ao final, incrementamos a variável `i` por 1, avançando para o próximo índice.

### Exercício

Crie um programa que verifique se um valor (armazenado na variável de mesmo nome) **existe** no array de cinco elementos chamado `idades`. Caso o valor exista, o valor retornado da função `main` deve ser `0`, do contrário deve ser `1`.

```c title="achar.c"
#include <stdio.h>

int main(void)
{
    int valor = 22;
    int idades[5] = {60, 18, 22, 34, 22};

    // ...

    return 1;
}
```

Além dos valores de saída, uma mensagem deve ser exibida. Com as variáveis de teste acima, a saída é:

```console
$ ./achar
Sim, o valor 22 está no índice 2 do array.
```

Perceba que só **uma** mensagem foi exibida, mesmo que 22 esteja em `idades` duas vezes (nos índices `#!c 2` e `#!c 4`).

Quando o `valor` não está em `idades` (como no código à esquerda), a saída é a da direita:

<div class="grid" markdown>

```c title="achar.c"
int valor = 22;
int idades[5] = {8, 9, 10, 16, 21};
```

```console title="Saída"
$ ./achar
Não, o valor 22 não está no array.
```

</div>

O **mesmo** código deve funcionar para esses três casos de teste:

=== "Teste 1"

    ```c title="achar.c"
    int valor = 10;
    int idades[5] = {60, 18, 22, 34, 10};
    ```

    ```console title="Saída"
    $ ./achar
    Sim, o valor 10 está no índice 4 do array.
    ```

=== "Teste 2"

    ```c title="achar.c"
    int valor = 18;
    int idades[5] = {18, 22, 30, 40, 20};
    ```

    ```console title="Saída"
    $ ./achar
    Sim, o valor 18 está no índice 0 do array.
    ```

=== "Teste 3"

    ```c title="achar.c"
    int valor = 12;
    int idades[5] = {13, 14, 15, 16, 17};
    ```

    ```console title="Saída"
    $ ./achar
    Não, o valor 12 não está no array.
    ```

??? resposta

    <!--FIX: Como explicar a resposta ?-->

    ```c
    #include <stdbool.h>
    #include <stdio.h>

    int main(void)
    {
        int valor = 22;
        int idades[5] = {60, 18, 22, 34, 22};

        for (int i = 0; i < 5; i++)
        {
            if (idades[i] == valor)
            {
                printf("Sim, o valor %d está no índice %d do array.\n", valor, i);
                return 0;
            }
        }

        printf("Não, o valor %d não está no array.\n", valor);

        return 1;
    }
    ```

## O que acontece por debaixo dos panos?

Vimos que declarar um array "reserva espaço na memória", mas o que isso significa? Agora que entendemos a sintaxe básica dos arrays, vamos entender **como o computador organiza um**.

### Onde ficam as variáveis?

O computador tem dois tipos principais de memória:

- As **não voláteis** (HD e SSD), que mantêm os dados mesmo sem energia, por isso guardam fotos, vídeos e os próprios programas, como o executável que o GCC gera.
- Já as **voláteis** (RAM) perdem os dados ao desligar o computador, pois guardam os bits em circuitos que precisam de energia constante.

O processador lê e escreve diretamente na RAM, mas não no disco - é essa diferença que faz a memória RAM ser mais rápida: se a RAM levasse 1 segundo para responder, um SSD levaria alguns minutos. Ao executar `./main`, o sistema operacional **copia o programa do disco para a RAM**, e é na RAM que as variáveis vivem.

### Blocos e endereços

!!! nota

    Lembre-se de que **1 bit** é um valor que pode ser `0` ou `1`; **1 byte** nada mais é do que um conjunto de 8 bits.

Pense na RAM como uma sequência de "blocos" bem pequenos que, juntos, formam uma grande lista. Cada bloco tem **tamanho fixo**, determinado pelo _hardware_, e nos computadores modernos ele é de **1 byte**.

Assim como os elementos de um array, cada byte possui um **endereço** único - que é um **número** usado para o identificar na memória, ou seja, um **índice**. O tamanho do endereço também depende do _hardware_.

???+ exemplo "Representação gráfica"

    A imagem abaixo é uma ótima visualização da memória RAM: dentro de cada "caixa" há um valor de 1 byte; acima está o endereço (o índice) desse byte - que vai de `0` até `n - 1`, totalizando `n` bytes. O terceiro byte (endereço `2`) está em destaque, ele _pode_ ser a letra "C", que vimos em [Variáveis](./variaveis.md).

    ![Memória RAM como uma sequência de números](../assets/imagens/arrays/memoria-dec-claro.webp#only-light)
    ![Memória RAM como uma sequência de números](../assets/imagens/arrays/memoria-dec-escuro.webp#only-dark)

    Os mesmos valores em **binário** são:

    ![Memória RAM como uma sequência de bytes](../assets/imagens/arrays/memoria-bin-claro.webp#only-light)
    ![Memória RAM como uma sequência de bytes](../assets/imagens/arrays/memoria-bin-escuro.webp#only-dark)

    Na realidade, o valor de `n` é muito grande. Uma memória RAM de 4 Giga bytes - tamanho considerado pequeno para um PC atual - possui por volta de **4 bilhões** de bytes. Como o último endereço vale `n - 1`, para essa memória RAM o último endereço seria $4 \times 10^9 - 1$, que vale $3999999999$.

Em C, usamos o operador `#!c &` (o "e" comercial) para ver o **endereço de memória de uma variável** da seguinte forma: `#!c &variavel`.
Para exibir esse endereço em **hexadecimal** usamos o `%p` no `#!c printf`:

```c
#include <stdio.h>

int main(void)
{
    int idade = 18;

    printf("Endereço de idade: %p\n", &idade);

    return 0;
}
```

??? importante "Sistema Hexadecimal"

    O `%p` mostra o endereço em **hexadecimal**, e não em decimal. A saída será algo como:

    ```
    Endereço de idade: 0x7ffe4b2c1a3c
    ```

    Em [Variáveis](./variaveis.md#bits-e-o-sistema-binário), vimos que o sistema decimal usa 10 símbolos por dígito (`0` a `9`) e o binário usa 2 (`0` e `1`). O hexadecimal usa **16 símbolos**: os dez dígitos de sempre e as letras `A` a `F`, que valem de 10 a 15.

    | Decimal | Binário | Hexadecimal |
    | :-: | :-: | :-: |
    | 0 a 9 | `0000` a `1001` | `0` a `9` |
    | 10 | `1010` | `A` |
    | 11 | `1011` | `B` |
    | 12 | `1100` | `C` |
    | 13 | `1101` | `D` |
    | 14 | `1110` | `E` |
    | 15 | `1111` | `F` |

    Os pesos das posições são potências de **16**, assim como eram potências de 2 no binário. O prefixo `0x` indica que o número é hexadecimal, e não faz parte do valor.

    **Por que usar hexadecimal para endereços?** Porque cada dígito hexadecimal corresponde a exatamente **4 bits**, então um byte (8 bits) são sempre **2 dígitos**. A conversão com o binário é direta, sem nenhuma conta. Lembra do `0100 0011`, que vale 67? Separando em grupos de 4 bits, temos `0100` = `4` e `0011` = `3`, ou seja, `0x43`. Conferindo: $4 \times 16 + 3 = 67$.

    Escrever um endereço de 64 bits em binário exigiria 64 dígitos, e em hexadecimal bastam 16 (o `printf` omite os zeros à esquerda, por isso o nosso tem menos). **É um jeito compacto de escrever bits, sem perder a ligação com eles**.

Execute o programa várias vezes e perceberá que o valor do endereço muda constantemente; isso é devido a como o sistema operacional reserva a memória para o programa - caso nada seja inicializado, a variável vai receber um valor aleatório sem nenhuma conexão com o valor que estava antes no mesmo endereço; **esse é o lixo de memória**.

### Alocação Contígua na Memória

Quando você declara `#!c double temperaturas[5];`, o compilador não espalha esses 5 números em lugares aleatórios da memória. Ele reserva 40 **bytes contíguos (lado a lado)** na memória RAM - isso mesmo: 40!

Cada variável do tipo `#!c double` não ocupa apenas 1 byte, mas sim **8 bytes**. Uma lista de 5 doubles ocupará $5 \times 8$ bytes, ou seja, 40 bytes. Já uma lista com 10 doubles ocupará 80 bytes ($10 \times 8$).

Para ver o tamanho **em bytes** de um tipo ou variável, usamos o operador `#!c sizeof`.

> O formatador `%zu` é utilizado para imprimir o tipo de retorno do `#!c sizeof`, que é chamado de `#!c size_t`.

```c
int main(void)
{
    printf("Tamanho do tipo double: %zu\n", sizeof(double));

    return 0;
}
```

Também podemos passar uma variável:

```c
int main(void)
{
    int idade = 18;

    printf("Tamanho da variável idade (ou seja, do tipo int): %zu\n", sizeof(idade));

    return 0;
}
```

Mas por que os tipos têm tamanhos diferentes? Lembra que, em [Variáveis](./variaveis.md), vimos que o computador só guarda zeros e uns? Cada **bit** guarda um desses dois valores, e um **byte** é um grupo de 8 bits. Quanto mais bits uma variável tem, mais **combinações diferentes** de zeros e uns ela consegue formar, e portanto mais valores distintos consegue representar:

| Bits | Combinações   | Conta            |
| :--: | :-----------: | :--------------: |
| 1    | 2             | $2^1$            |
| 2    | 4             | $2^2$            |
| 8    | 256           | $2^8$            |
| 32   | 4 294 967 296 | $2^{32}$         |

Cada tipo recebe a quantidade de bytes necessária para o tipo de informação que ele guarda:

- O `char` ocupa **1 byte** (8 bits), ou seja, $256$ combinações. É o bastante para a Tabela ASCII, que vimos em [Variáveis](./variaveis.md), cada combinação sendo um caractere.
- O `int` ocupa **4 bytes** (32 bits), ou seja, cerca de 4,3 bilhões de combinações. Como precisamos de números negativos e positivos, essas combinações são divididas entre eles, e o `int` vai de $-2147483648$ até $2147483647$.
- O `double` ocupa **8 bytes** (64 bits). Aqui, mais bits não servem para ir mais longe, mas para ter **mais precisão**: é por isso que o `double` guarda mais casas decimais que o `float` (4 bytes).

Confira no seu computador:

```c
#include <stdio.h>

int main(void)
{
    printf("char:   %zu byte(s)\n", sizeof(char));
    printf("int:    %zu byte(s)\n", sizeof(int));
    printf("float:  %zu byte(s)\n", sizeof(float));
    printf("double: %zu byte(s)\n", sizeof(double));

    return 0;
}
```

Podemos representar a organização da lista `double temperaturas[7] = {20.0, 21.0, 22.0, 23.0, 24.0, 25.0, 26.0}` na memória RAM em uma tabela. Vamos **supor** que o endereço de memória dessa lista começa em `1000`.

| Endereço de Memória |     Elemento      | Valor |
| :-----------------: | :---------------: | :---- |
|        1000         | `temperaturas[0]` | 20.0  |
|        1008         | `temperaturas[1]` | 21.0  |
|        1016         | `temperaturas[2]` | 22.0  |
|        1024         | `temperaturas[3]` | 23.0  |
|        1032         | `temperaturas[4]` | 24.0  |
|        1040         | `temperaturas[5]` | 25.0  |
|        1048         | `temperaturas[6]` | 26.0  |

### Por que o índice começa em 0?

Essa é uma das dúvidas mais comuns de quem está aprendendo a programar! A resposta está na matemática que o processador faz para encontrar um elemento na memória.

Para o computador, o nome da lista (`temperaturas`) representa o **endereço inicial (endereço base)** onde o bloco começa, em outras palavras: o endereço do **primeiro elemento**. O índice não é o "número da posição", mas sim um **deslocamento (_offset_)** a partir da origem.

A fórmula para calcular o endereço de qualquer elemento é:

$$
\text{Endereço do Elemento} = \text{Endereço Base} + (\text{Índice} \times \text{Tamanho do Tipo})
$$

Veja o cálculo para cada índice considerando o endereço base `1000` e `sizeof(double) = 8 bytes`:

- Para o **primeiro elemento**: $\text{Endereço} = 1000 + (0 \times 8) = 1000$ (deslocamento **zero**!).
- Para o **segundo elemento**: $\text{Endereço} = 1000 + (1 \times 8) = 1008$.
- Para o **terceiro elemento**: $\text{Endereço} = 1000 + (2 \times 8) = 1016$.

Note que o compilador do C **já faz essa operação**. Ao acessarmos o terceiro elemento de `temperaturas` em `temperaturas[2]`, o compilador já multiplica o tamanho da variável `double` pelo índice e soma ao endereço base.

### `sizeof` de uma lista?

Veja o código a seguir:

```c
#include <stdio.h>

int main(void)
{
    double temperaturas[3] = {20.0, 21.0, 22.0};

    printf("O tamanho da lista em bytes é %zu.\n", sizeof(temperaturas));
    return 0;
}
```

Qual você acha que será o tamanho do `sizeof(temperaturas)`? Ao rodarmos o programa, temos que o tamanho é de 24 bytes, o que faz sentido - já que a lista possui 3 elementos de 8 bytes, ou seja, **24 bytes** no total.
Sabendo disso, tente pensar em um jeito de usar o tamanho da lista em bytes e o tamanho de cada elemento para calcular o total de elementos da lista.

<details>
<summary>Clique aqui para ver a resposta.</summary>

Podemos dividir o _tamanho da lista em bytes_ pelo _tamanho de cada elemento_:

```c
#include <stdio.h>

int main(void)
{
    double temperaturas[3] = {20.0, 21.0, 22.0};
    const int total = sizeof(temperaturas) / sizeof(double);

    printf("O total de elementos é %d.\n", total);

    return 0;
}
```

</details>

O resultado são 3 elementos. Aumente a lista para 5 elementos e veja a saída.

O único problema é que essa estratégia nem sempre funciona, tente adivinhar qual é a saída do código a seguir:

```c
#include <stdio.h>

int pegar_tamanho(double lista[])
{
    return sizeof(lista) / sizeof(double);
}

int main(void)
{
    double temperaturas[5] = {21.0, 22.0, 23.0, 24.0, 25.0};

    printf("%d\n", pegar_tamanho(temperaturas));

    return 0;
}
```

O resultado esperado é 5, mas o que foi dado: 1! Lembre-se de que, em [Funções](./funcoes.md), vimos que todos os argumentos da função são **copiados**. O esperado seria que a lista `temperaturas` fosse copiada para a função `pegar_tamanho`, mas o que acontece é que **apenas o endereço de memória da lista é copiado**. Em outras palavras, o esperado seria que o tamanho em bytes da lista fosse 40 bytes ($5 \times 8$), mas o resultado é apenas 8 bytes:

```c
#include <stdio.h>

int pegar_tamanho(double lista[])
{
    printf("Dentro da função: sizeof(lista) = %zu\n", sizeof(lista));

    return sizeof(lista) / sizeof(double);
}

int main(void)
{
    double temperaturas[5] = {21.0, 22.0, 23.0, 24.0, 25.0};

    printf("Fora da função: sizeof(lista) = %zu\n", sizeof(temperaturas));

    printf("%d\n", pegar_tamanho(temperaturas));

    return 0;
}
```

Ao passarmos uma lista para uma função, a lista passa a ser representada apenas com o **endereço inicial**, e com isso todas as informações sobre o tamanho da lista se perdem dentro da função. Veremos o que isso realmente significa em [Inserir Referência](), mas a solução é passar a lista e o tamanho para a função. Vemos isso no código a seguir, que calcula a soma dos elementos da lista `temperaturas`, por meio da função `somatorio_lista`:

```c
#include <stdio.h>

double somatorio_lista(double lista[], int tamanho);

int main(void)
{
    double temperaturas[5] = {20.0, 21.0, 22.0, 23.0, 24.0};
    const int tamanho = sizeof(temperaturas) / sizeof(double);

    printf("&temperaturas = %p\n", (void *)temperaturas);
    double soma = somatorio_lista(temperaturas, tamanho);

    double media = soma / tamanho;

    printf("A média de temperatura foi de %f°C\n", media);

    return 0;
}

double somatorio_lista(double lista[], int tamanho)
{
    printf("&lista = %p\n", (void *)lista);

    double soma = 0.0;

    for (int i = 0; i < tamanho; i++)
    {
        soma += lista[i];
    }

    return soma;
}
```

Veja que tanto a lista `temperaturas` quanto `lista` possuem o **mesmo endereço**.

### Por que `temperaturas[100]` não gera erro?

O que acontece se declararmos uma lista de 5 elementos e tentarmos acessar a posição `100`?

```c
double temperaturas[5] = {20.0, 21.0, 22.0, 23.0, 24.0};

printf("Valor no índice 100: %f\n", temperaturas[100]);
```

O programa compila e nenhum erro foi gerado. Ao executar o programa, um valor também é exibido, mas ele não é o da lista.

Em linguagens mais modernas (como Python, Java ou C#), o programa imediatamente para e exibe um erro de "Índice fora dos limites" (_Index Out of Bounds Exception_).

No entanto, **a linguagem C não faz checagem de limites (_bounds checking_)**.

### Por que o C funciona assim?

O C foi projetado focado em **velocidade máxima**. Fazer uma verificação de limites em cada acesso a um elemento exigiria que o processador executasse instruções extras de comparação antes de ler a memória. O criador do C preferiu dar confiança total ao programador.

Ao executar `notas[100]`, o C aplica a mesma fórmula matemática: pega o endereço base de `notas`, avança $100 \times 4 = 400$ bytes na memória RAM e lê o valor que estiver guardado lá.

Isso pode gerar o **lixo de memória**, que ocorre quando o programa lê um valor aleatório que pertencia a outra variável do sistema.

Esse comportamento imprevisível é chamado de **Comportamento Indefinido (_Undefined Behavior_)**. É responsabilidade do programador garantir que o código nunca acesse índices inválidos!

### Conectando o operador `&` e o `scanf`

Lembra que no módulo de [Estruturas de Repetição](./repeticao.md) usamos o operador `&` para ler valores no `scanf`?

```c
int numero;
scanf("%d", &numero);
```

O operador `&` significa **"endereço de memória de"**. Ele informa ao `scanf` em **qual endereço de memória** o **valor lido** do teclado deve ser **guardado**.

Agora veja que curioso: quando queremos ler um valor direto para uma posição da lista, passamos o endereço daquela posição específica:

```c
#include <stdio.h>

int main(void)
{
    int numeros[3];
    const int total = sizeof(numeros) / sizeof(int);

    printf("Endereço da lista total: %p\n", (void *)&total);

    for (int i = 0; i < total; i++)
    {
        printf("&numeros[%d] = %p\n", (void *)&numeros[i]);
        scanf("%d", &numeros[i]);
    }

    return 0;
}
```

O `&numeros[i]` entrega ao `scanf` o endereço exato do byte onde o elemento da posição `i` está alocado na RAM!

## Boas Práticas

### 1. Sempre Inicialize suas Listas

Para evitar trabalhar acidentalmente com lixo de memória, inicialize a lista na declaração:

```c
int pontuacoes[10] = {0}; // Todos os 10 elementos começam zerados
```

### 2. Cuidado com os limites (`<` vs `<=`)

Em uma lista com 4 elementos, o último índice válido é 3. Para uma lista de $n$ elementos, o último índice é $n - 1$. Dentro do `for` loop, tome cuidado para não colocar o `<=` sem querer, como no caso a seguir:

```c
#include <stdio.h>

int main(void)
{
    int numeros[4] = {10, 11, 12, 13};
    const int total = sizeof(numeros) / sizeof(int);

    for (int i = 0; i <= total; i++)
    {
        printf("O número no índice %d é: %d.\n", i, numeros[i]);
    }

    return 0;
}
```

O valor do índice 4 é exibido, mas ele não existe. A correção é usar o `<`.

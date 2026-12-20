---
status: andamento
---

# Arrays

Até agora, usamos variáveis _individuais_ para cada dado: uma variável para a idade, outra para a nota de uma prova ou para o saldo de uma conta. Mas pense em uma situação em que tenhamos que **agrupar valores do mesmo tipo**, como na hora de calcular a **média de temperatura** nos dias úteis da **semana** ou a média das notas de uma sala, como faríamos isso?

Nesse módulo vamos conhecer os **arrays** (também chamados de **vetores**), que nos possibilitam **agrupar vários valores do mesmo tipo em uma única variável**.

## O Problema

Vamos pensar no problema de calcular a média da temperatura nos dias úteis na semana. Com o que vimos até agora, conseguimos criar cinco variáveis do tipo `#!c double` para armazenar as temperaturas ao longo de cada dia, depois é só somá-las e dividir por cinco que temos a média. Podemos dar qualquer nome para as variáveis, o importante é eles serem diferentes; como estamos lidando com dias, podemos adicionar um sufixo que indique à qual dia a temperatura se refere:

```c
#include <stdio.h>

int main(void)
{
    double temperatura_1 = 20.0;
    double temperatura_2 = 21.0;
    double temperatura_3 = 22.0;
    double temperatura_4 = 23.0;
    double temperatura_5 = 24.0;

    double soma = temperatura_1 + temperatura_2 + temperatura_3 + temperatura_4 + temperatura_5;
    double media = soma / 5.0;

    printf("A média de temperatura é %gºC\n", media);

    return 0;
}
```

O código compila e funciona corretamente, mas existe algo que precisa melhorar em sua **estrutura**. Ao usar variáveis separadas para armazenar cada temperatura, perdemos a habilidade de **diminuir ou expandir o total de dias** do cálculo da média - como aumentar para uma semana ou diminuir para três dias. Note como as variáveis fazem parte do mesmo **grupo**; até os nomes são parecidos, sendo diferenciados apenas por um sufixo.

Vamos ver como os arrays são usados para agrupar esses diferentes valores de temperatura e, ao final do módulo, **pedir** para o usuário digitar o total de dias e temperatura de cada um para calcular a média de forma mais dinâmica.

## Declaração

Abaixo, colocamos as cinco variáveis de `temperatura` em um array:

```c hl_lines="5"
#include <stdio.h>

int main(void)
{
    double temperaturas[5];

    return 0;
}
```

Essa declaração reserva _espaço na memória_ para guardar exatamente cinco números do tipo `#!c double` na variável `temperaturas`; primeiro informamos o **tipo** dos elementos, depois o **nome** do array e, entre colchetes (`[]`), o **total** de elementos que ele poderá guardar - também chamado de **comprimento** do array. Após a declaração não é possível **expandir** o número de elementos.

A declaração abaixo guarda 10 valores do tipo `#!c int` na variável `idades`:

```c
int idades[10];
```

## Acessando os Elementos pelo Índice

Cada elemento dentro de um array é identificada por uma posição chamada de **índice**. Para alterar o **valor armazenado** no **segundo elemento** do array `#!c int idades[3]`, indicamos o elemento que vamos acessar (`#!c idades[1]`) e usamos da atribuição (`#!c =`) para mudar o valor:

```c hl_lines="3"
int idades[3];

idades[1] = 18;
```

Em C (e na maioria das linguagens de programação), os índices **sempre começam em `#!c 0`**, e não em `#!c 1`. O primeiro, segundo e terceiro elementos do array `idades` são identificados pelos respectivos índices: `#!c 0`, **`#!c 1`**, `#!c 2` (**não teremos um índice `#!c 3`**).

Já para **ler** o valor desse mesmo elemento, apenas indicamos o elemento que vamos acessar (pelo índice):

```c hl_lines="5"
int idades[3];

idades[1] = 18;

printf("Segunda idade vale: %d.\n", idades[1]);
```

!!! bug "Acessando elementos fora do array"

    O mais estranho é que a linguagem C **não verifica** se um índice está dentro do array. O código a seguir altera e lê o elemento de índice `#!c 9` de um array com três elementos, mas compila **sem avisos**:

    ```c title="Código"
    #include <stdio.h>

    int main(void)
    {
        int idades[3];

        idades[9] = 12;

        printf("A décima idade não existe, mas seu valor é: %d\n", idades[9]);

        return 0;
    }
    ```

    ```console title="Compilando e executando"
    $ gcc -Wall -Wextra -o main main.c
    $ ./main
    A décima idade não existe, mas seu valor é: 12
    ```

    Veremos nesse módulo o que "acessar um elemento" realmente significa em C, o que vai nos ajudar a entender esse comportamento.

Podemos refatorar o código do problema da média das temperaturas com esses conceitos: trocamos as cinco variáveis diferentes por um único array de cinco elemento; depois, usamos os índices de `#!c 0` a `#!c 4` para acessar as temperaturas do primeiro ao quinto dia, trocando o sufixo pelo acesso aos elementos do array:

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

    double soma = temperaturas[0] + temperaturas[1] + temperaturas[2] + temperaturas[3] + temperaturas[4];
    double media = soma / 5.0;

    printf("A média de temperatura é %g°C\n", media);

    return 0;
}
```

Ainda estamos com o mesmo problema: o código não é expansível. A seguir veremos como utilizar **estruturas de repetição** junto com os arrays para resolver essas questões.

<!--
## Inicialização

Assim como variáveis normais, se você declarar um array e não atribuir valores aos seus elementos ele conterá **valores aleatórios** (o "lixo de memória").

Podemos inicializar os elementos um por um (como vimos na seção acima) ou todos juntos no momento da declaração do array, usando da seguinte sintaxe.

```c
double temperaturas[3] = {20.0, 21.0, 22.0};
```

Também é possível inicializar **todos os elementos com zero**, com o seguinte atalho:

```c
int idades[5] = {0};
```

!!! nota

    Quando você fornece menos valores do que o tamanho total do array, o compilador preenche automaticamente as posições restantes com `#!c 0`.

Ao declarar os elementos com as chaves (`{}`), é possível **omitir o tamanho** entre os colchetes, já que o compilador consegue descobri-lo automaticamente:

```c
double temperaturas[] = {20.0, 21.0, 22.0, 23.0, 24.0, 25.0, 26.0};
```

Reescrevendo no problema, temos:

```c
#include <stdio.h>

int main(void)
{
    double temperaturas[5] = {20.0, 21.0, 22.0, 23.0, 24.0};

    double soma = temperaturas[0] + temperaturas[1] + temperaturas[2] + temperaturas[3] + temperaturas[4];
    double media = soma / 5.0;

    printf("A média de temperatura é %gºC\n", media);

    return 0;
}
```

Uma coisa que não vimos ao declarar arrays é a possibilidade de utilizar uma **variável como o tamanho** dele, mas ao fazer isso **não podemos inicializar o array com valores entre chaves** (motivo que veremos mais para frente).

No código abaixo, a variável `#!c int total` é usada como o tamanho do array `#!c temperaturas`:

```c hl_lines="5-6"
#include <stdio.h>

int main(void)
{
    int total = 5;
    double temperaturas[total];

    temperaturas[0] = 20.0;
    temperaturas[1] = 21.0;
    temperaturas[2] = 22.0;
    temperaturas[3] = 23.0;
    temperaturas[4] = 24.0;

    double soma = temperaturas[0] + temperaturas[1] + temperaturas[2] + temperaturas[3] + temperaturas[4];
    double media = soma / total;

    printf("A média de temperatura é %g°C\n", media);

    return 0;
}
```
-->

## Percorrendo um array com `#!c for`

<!-- FIX: Em algum momento o valor mágico `3` deve ser problematizado, mas pesquisar se arrays na stack com comprimento dinâmico é uma boa prática. -->

A verdadeira força dos arrays surge quando os combinamos com as **estruturas de repetição**. Em vez de acessar cada posição manualmente, podemos usar a variável de controle do `#!c for` como o **índice** do array. Primeiro, vamos usar um `#!c for` para **pedir** ao usuário digitar as temperaturas de apenas três dias, a partir da função `#!c leia_double` que vimos em [Funções](./funcoes.md):

=== "Código"

    ```c hl_lines="10"
    #include <stdbool.h>
    #include <stdio.h>

    double leia_double(void);

    int main(void)
    {
        double temperaturas[3];

        for (int i = 0; i < 3; i++)
        {
            printf("Digite a temperatura do dia %d.\n", i + 1);

            temperaturas[i] = leia_double();
        }

        // ...

        return 0;
    }
    ```

=== "`leia_double`"

    <!-- FIX: Colocar o corpo da função. -->

Os índices dos arrays começam em `#!c 0`, portanto a variável de controle `i` também deve ser nula; é por isso que ao informar ao usuário o dia da temperatura que ele deve digitar, somamos `#!c 1` a `i` (não faz sentido pedir pelo "dia 0"!). Como o array `temperaturas` não tem um elemento de índice `#!c 3`, o `i` tem que ser **estritamente** menor que `#!c 3` (`#!c <`), mas **nunca igual**.

!!! bug "Limite do `#!c for` incorreto"
    <!-- FIX: pensar em um nome melhor para esse bug-->

    Tente adivinhar quantas iterações vão acontecer no código a seguir:

    ```c
    #include <stdbool.h>
    #include <stdio.h>

    int main(void)
    {
        double temperaturas[3];

        for (int i = 0; i <= 3; i++)
        {
            printf("Digite a temperatura do dia %d.\n", i + 1);

            temperaturas[i] = leia_double();
        }

        // ...

        return 0;
    }
    ```

    O código acima apresenta um erro muito sutil, trocamos o `#!c <` pelo `#!c <=`, o que faz o `#!c 3` ser considerado como um índice.

Por fim, podemos calcular a soma das temperaturas de dois jeitos:

1. A partir de um **novo `#!c for`**; ou
2. Dentro do mesmo `#!c for`.

=== "Dois `#!c for`"

    ```c hl_lines="17-21"
    #include <stdbool.h>
    #include <stdio.h>

    double leia_double(void);

    int main(void)
    {
        double temperaturas[3];

        for (int i = 0; i < 3; i++)
        {
            printf("Digite a temperatura do dia %d.\n", i + 1);

            temperaturas[i] = leia_double();
        }

        double soma = 0;
        for (int i = 0; i < 3; i++)
        {
            soma += temperaturas[i];
        }

        double media = soma / 3.0;

        printf("A média de temperatura é %gºC\n", media);

        return 0;
    }
    ```

=== "Um `#!c for`"

    ```c hl_lines="10 17"
    #include <stdbool.h>
    #include <stdio.h>

    double leia_double(void);

    int main(void)
    {
        double temperaturas[3];

        double soma = 0;
        for (int i = 0; i < 3; i++)
        {
            printf("Digite a temperatura do dia %d.\n", i + 1);

            temperaturas[i] = leia_double();

            soma += temperaturas[i];
        }

        double media = soma / 3.0;

        printf("A média de temperatura é %gºC\n", media);

        return 0;
    }
    ```

<!-- FIX: melhorar minha argumentação a favor dos dois ifs e contra um if. -->

A verdade é que as duas versões dos códigos estão certas, mas cada uma tem sua desvantagem. Quando usamos dois `#!c for`, cada seção do código passa a ter **uma responsabilidade única**, o que é muito útil para:

- Adicionar mais funcionalidades ao código, como exibir as temperaturas em ordem crescente ou decrescente e as maiores e menores durante um período personalizado.
- Clareza na leitura do código.

Ao usar apenas um `#!c for`, com o que conhecemos da linguagem C, perdemos essas duas vantagens, mas essa estratégia de concentrar cálculos em um único loop **pode** fazer o código ficar mais eficiente - dependendo das **operações** feitas. Como estamos apenas calculando uma soma, existe um custo muito pequeno, por isso a primeira versão é a melhor para esse caso.

!!! info "Usando a segunda versão"

    Nesse módulo estamos vendo como **agrupar** valores do **mesmo tipo**. Em [Structs](./structs.md) veremos como agrupar valores de **diferentes tipos**, o que vai nos possibilitar explorar melhor a primeira versão.

### Exercício

Crie um programa que verifique se um `valor` (armazenado na variável de mesmo nome) **existe** no array de cinco elementos chamado `idades`. Os casos e as mensagens esperadas estão nos códigos e saídas abaixo:

!!! success "Caso o valor exista"

    Mesmo que o valor `#!c 22` esteja presente em `idades` **duas vezes** apenas uma mensagem foi exibida.

    <div class="grid" markdown>

    ```c title="achar.c"
    int valor = 22;
    int idades[5] = {60, 18, 22, 34, 22};
    ```

    ```console title="Saída"
    $ ./achar
    Sim, o valor 22 está no índice 2 do array.
    ```

    </div>

!!! failure "Caso o valor **não** exista"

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

Esse é o código base:

```c title="achar.c"
#include <stdio.h>

int main(void)
{
    int valor = 22;
    int idades[5] = {60, 18, 22, 34, 22};

    // ...

    return 0;
}
```

A **mesma** resposta deve funcionar para esses três casos de teste:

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

        bool possui_valor = false;
        for (int i = 0; i < 5; i++)
        {
            if (idades[i] == valor)
            {
                possui_valor = true;
                break;
            }
        }

        if (possui_valor)
        {
            printf("Sim, o valor %d está no índice %d do array.\n", valor, i);
        }
        else
        {
            printf("Não, o valor %d não está no array.\n", valor);
        }

        return 0;
    }
    ```


## Funções e Arrays

Antes de fazermos um exercício, temos uma última melhoria a fazer: refatorar o código usando funções. Como o programa está muito pequeno, pode parecer que essa etapa é irrelevante, mas logo logo você verá sua importância. Vamos começar criando uma função que calcula a soma de **qualquer** array do tipo `#!c double`.

Essa é a assinatura de uma função chamada `print_array` que imprime os elementos de um array, na variável de mesmo nome:

```c
void print_array(int comprimento, int array[])
```

Passar o comprimento do array e o próprio array é uma particularidade da linguagem C, sem ele não conseguimos percorrer cada elemento do array, como na definição da função a seguir:

```c
void print_array(int comprimento, int array[])
{
    for (int i = 0; i < comprimento; i++)
    {
        printf("%d: %d\n", i, array[i]);
    }
}
```

!!! dica "Dica de nomenclatura"

    Outros nomes comuns para a variável `comprimento` são: `quantidade`, `total`, `n` e `qtd`. Ao invés de usar abreviações, prefira nomes mais descritivos e apropriados para o contexto.

    Você pode pensar que o nome "tamanho" também pode ser usado, mas ele tem outro significado em C (que veremos mais para frente).

### Exercício 1

_Refatorar o código em funções_

### Exercício 2

_Adicionar novas funcionalidades, como: procurar pelo maior e menor elemento e imprimir todas as temperaturas acima de 30º_

## Expandindo para mais dias

???+ nota "Última versão do código"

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

        printf("A média de temperatura é %gºC\n", media);

        return 0;
    }
    ```

O maior problema que impede expandir o calculo da média para mais (ou até menos) dias no código acima é **o comprimento do array ser um valor mágico**. Note como o `#!c 3` é usado em diversos lugares: primeiro para declarar o comprimento do array, depois para percorrê-lo (elemento por elemento) e por último para calcular a média. Se fosse necessário calcular a média para um único dia, uma semana ou um mês teríamos que mudar o comprimento do array nesses três lugares, e ainda por cima, inserir os valores das temperaturas.

Para resolver esse problema vamos primeiro modificar como lemos os dados das temperaturas: agora vamos pedir para o usuário digitar o **total** de dias - e usar esse valor na declaração, `#!c for` e cálculo da média - para em seguida pedir as temperaturas medidas em cada um, para então calcular a média.
Podemos usar as funções `#!c leia_int` e `#!c leia_double` que criamos em [Funções](./funcoes.md), para pedir esses dados. Tente fazer essa alteração a partir do código abaixo:

```c
#include <stdio.h>

int leia_int(void);
double leia_double(void);

int main(void)
{
    printf("Digite o total de dias.\n");

    int total = leia_int();
    double temperaturas[total];

    // ...

    return 0;
}
```

??? pergunta "Será que devo copiar e colar as funções `#!c leia`?"

    Por mais que eu tenha dito que copiar e colar o código não é aconselhável nesse guia, as funções do tipo `#!c leia` são uma excessão; a partir desse ponto do guia o funcionamento dessas funções já deve estar bem claro para você, copiar e colar nesse caso não traz vantagem. Mais para frente veremos um jeito de **organizar** todas essas funções em um arquivo e usar em diversos códigos! Mas por enquanto, você **pode copiar e colar**.

    === "`#!c leia_int`"

        ```c
        int leia_int(void)
        {
            int numero;

            bool leitura_valida = false;
            do
            {
                printf("> ");

                int r = scanf("%d", &numero);
                if (r != 1)
                {
                    while (getchar() != '\n')
                    {
                    }

                    printf("Digite um número inteiro!\n");
                }
                else
                {
                    leitura_valida = true;
                }
            } while (!leitura_valida);

            return numero;
        }
        ```

    === "`#!c leia_double`"

        ```c
        double leia_double(void)
        {
            double numero;
            bool leitura_valida = false;
            do
            {
                printf("> ");

                int r = scanf("%lf", &numero);
                if (r != 1)
                {
                    while (getchar() != '\n')
                    {
                    }

                    printf("Digite um número real!\n");
                }
                else
                {
                    leitura_valida = true;
                }
            } while (!leitura_valida);

            return numero;
        }
        ```

## O que acontece por debaixo dos panos?

Vimos que declarar um array e até uma variável "reserva espaço na memória", mas o que isso significa? Agora que entendemos a sintaxe básica dos arrays, vamos entender **como o computador organiza um**.

### Onde ficam as variáveis?

O computador tem dois tipos principais de memória:

- As **não voláteis** (HD e SSD), que mantêm os dados mesmo sem energia, por isso guardam fotos, vídeos e os próprios programas (como o executável que o GCC gera).
- Já as **voláteis** (RAM) perdem os dados ao desligar o computador, pois guardam os bits em circuitos que precisam de energia constante.

O processador lê e escreve diretamente na RAM, mas não no disco - é essa diferença que faz a memória RAM ser mais rápida: se a RAM levasse 1 segundo para responder, um SSD levaria alguns minutos. Ao executar `./main`, o sistema operacional **copia o programa do disco para a RAM**, e é na RAM que as variáveis vivem.

### Blocos e endereços

!!! nota

    Lembre-se de que **1 bit** é um valor que pode ser `0` ou `1`; **1 byte** nada mais é do que um conjunto de 8 bits.

Pense na RAM como uma sequência de "blocos" bem pequenos que, juntos, formam uma grande lista. Cada bloco tem **tamanho fixo**, determinado pelo _hardware_, e nos computadores modernos ele é de **1 byte**.

Assim como os elementos de um array, cada byte possui um **endereço** único - que é um **número** usado para o identificá-lo na memória, ou seja, um **índice**. O tamanho do endereço depende do tamanho da memória RAM disponível.

???+ exemplo "Representação gráfica"

    A imagem abaixo é uma ótima visualização da memória RAM: dentro de cada "caixa" há um valor de 1 byte; acima está o endereço desse byte - que vai de `0` até `n - 1`, totalizando `n` bytes. O terceiro byte (endereço `2`) está em destaque, ele _pode_ ser a letra "C", que vimos em [Variáveis](./variaveis.md).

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

    **Por que usar hexadecimal para endereços?** Porque cada dígito hexadecimal corresponde a exatamente **4 bits**, então um byte (8 bits) são sempre **2 dígitos**. A conversão com o binário é direta, sem nenhuma conta. Lembra do `#!c 0100 0011`, que vale 67? Separando em grupos de 4 bits, temos `#!c 0100` = `4` e `#!c 0011` = `3`, ou seja, `#!c 0x43`. Conferindo: $4 \times 16 + 3 = 67$.

    Escrever um endereço de 64 bits em binário exigiria 64 dígitos, e em hexadecimal bastam 16 (o `printf` omite os zeros à esquerda, por isso o nosso tem menos). **É um jeito compacto de escrever bits, sem perder a ligação com eles**.

Execute o programa várias vezes e perceberá que o valor do endereço muda constantemente; isso é devido a como o sistema operacional reserva a memória para o programa - caso nada seja inicializado, a variável vai receber um valor aleatório sem nenhuma conexão com o valor que estava antes no mesmo endereço - **esse é o lixo de memória**.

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

Mas por que os tipos têm tamanhos diferentes? Lembra que, em [Variáveis](./variaveis.md), vimos que o computador só guarda zeros e uns? Quanto mais bits uma variável tem, mais **combinações diferentes** de zeros e uns ela consegue formar, e portanto mais valores distintos consegue representar:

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

As imagens abaixo mostram duas formas de visualizar a organização de uma array em C. Em ambas, o array `#!c int idades[3] = {3, 1, 5}` é representado na memória RAM, começando no endereço `#!c 12` e indo até `#!c 20`. Cada "bloco" possui um byte, e como o tipo `#!c int` tem `#!c 4` bytes, na representação genérica os elementos ocupam todos esses quatro blocos.

Já a segunda mostra como um processador real enxerga o mesmo array; no caso, os processadores da família x86 - como o [Intel Core i3](https://pt.wikipedia.org/wiki/Intel_Core_i3) e [Intel Core i7](https://pt.wikipedia.org/wiki/Intel_Core_i7). Os bytes mais acinzentados são bytes que fazem parte do elemento, mas estão zerados.

=== "Memória RAM genérica"

    ![Memória RAM de uma lista de `int`](../assets/imagens/arrays/memoria-array-int-claro.webp#only-light)
    ![Memória RAM de uma lista de `int`](../assets/imagens/arrays/memoria-array-int-escuro.webp#only-dark)

=== "Memória RAM em x86"

    ![Memória RAM de uma lista de `int` em x86](../assets/imagens/arrays/memoria-array-int-x86-claro.webp#only-light)
    ![Memória RAM de uma lista de `int` em x86](../assets/imagens/arrays/memoria-array-int-x86-escuro.webp#only-dark)

```c title="exemplo.c"
#include <stdio.h>

int main(void)
{
    int idades[3] = {3, 1, 5};

    printf("Os endereços dos elementos são:\n");

    printf("%p\n", &idades[0]);
    printf("%p\n", &idades[1]);
    printf("%p\n", &idades[2]);

    return 0;
}
```

```console title="Possível Saída"
$ ./exemplo
Os endereços dos elementos são:
0x7fffceb66178
0x7fffceb6617c
0x7fffceb66180
```

<!-- Podemos representar a organização da lista `double temperaturas[7] = {20.0, 21.0, 22.0, 23.0, 24.0, 25.0, 26.0}` na memória RAM em uma tabela. Vamos **supor** que o endereço de memória dessa lista começa em `1000`. -->
<!---->
<!-- | Endereço de Memória |     Elemento      | Valor | -->
<!-- | :-----------------: | :---------------: | :---- | -->
<!-- |        1000         | `temperaturas[0]` | 20.0  | -->
<!-- |        1008         | `temperaturas[1]` | 21.0  | -->
<!-- |        1016         | `temperaturas[2]` | 22.0  | -->
<!-- |        1024         | `temperaturas[3]` | 23.0  | -->
<!-- |        1032         | `temperaturas[4]` | 24.0  | -->
<!-- |        1040         | `temperaturas[5]` | 25.0  | -->
<!-- |        1048         | `temperaturas[6]` | 26.0  | -->

### Por que o índice começa em 0?

<!-- FIX: Explicar essa seção a partir da imagem acima. -->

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

    printf("A média de temperatura foi de %gºC\n", media);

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

Em um array com 4 elementos, o último índice válido é 3. Para um array de $n$ elementos, o último índice é $n - 1$. Dentro do `for` loop, tome cuidado para não colocar o `<=` sem querer, como no caso a seguir:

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

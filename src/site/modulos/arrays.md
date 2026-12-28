---
status: andamento
---

# Arrays

Até agora, usamos variáveis _individuais_ para cada dado: uma variável para a idade, outra para a nota de uma prova ou para o saldo de uma conta. Mas pense em uma situação em que tenhamos que **agrupar valores do mesmo tipo**, como na hora de calcular a **média de temperatura** nos dias úteis da **semana** ou a média das notas de uma sala. Como faríamos isso?

Neste módulo vamos conhecer os **arrays** (também chamados de **vetores**), que nos possibilitam **agrupar vários valores do mesmo tipo em uma única variável**.

## O Problema

Vamos pensar no problema de calcular a média da temperatura nos dias úteis da semana. Com o que vimos até agora, conseguimos criar cinco variáveis do tipo `#!c double` para armazenar as temperaturas ao longo de cada dia, depois é só somá-las e dividir por cinco para obter a média. Podemos dar qualquer nome para as variáveis, o importante é que sejam diferentes; como estamos lidando com dias, podemos adicionar um sufixo que indique a qual dia a temperatura se refere:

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

    printf("A média de temperatura é %g°C\n", media);

    return 0;
}
```

O código compila e funciona corretamente, mas existe algo que precisa melhorar em sua **estrutura**. Ao usar variáveis separadas para armazenar cada temperatura, perdemos a habilidade de **diminuir ou expandir o total de dias** do cálculo da média - como aumentar para uma semana ou diminuir para três dias. Note como as variáveis fazem parte do mesmo **grupo**; até os nomes são parecidos, sendo diferenciados apenas por um sufixo.

Vamos ver como os arrays são usados para agrupar esses diferentes valores de temperatura e, ao final do módulo, **pedir** ao usuário o total de dias e a temperatura de cada um, calculando a média de forma mais dinâmica.

## Declaração

Abaixo, substituímos as cinco variáveis de temperatura por um único array:

```c hl_lines="5"
#include <stdio.h>

int main(void)
{
    double temperaturas[5];

    return 0;
}
```

Essa declaração reserva _espaço na memória_ para guardar exatamente cinco números do tipo `#!c double` na variável `temperaturas` - esses são os chamados **elementos** do array. Primeiro informamos o **tipo** dos elementos, depois o **nome** do array e, entre colchetes (`[]`), o **total** de elementos que ele poderá guardar - também chamado de **comprimento** do array. Depois da declaração, **não é possível mudar** esse número: o array não cresce nem encolhe.

A declaração abaixo reserva espaço para três valores do tipo `#!c int` na variável `idades`:

```c
int idades[3];
```

## Acessando os Elementos pelo Índice

Cada elemento dentro de um array é identificado por uma posição chamada de **índice**. Para alterar o **valor armazenado** no **segundo elemento** do array `#!c int idades[3]`, indicamos o elemento que vamos acessar (`#!c idades[1]`) e usamos a atribuição (`#!c =`) para mudar o valor:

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

    O mais estranho é que a linguagem C **não verifica** se um índice está dentro do array. O código a seguir altera e lê o elemento de índice `#!c 9` de um array com três elementos, mas, na minha máquina, compila **sem avisos**:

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

    ```console title="Compilando e executando (possível saída)"
    $ gcc -Wall -o main main.c
    $ ./main
    A décima idade não existe, mas seu valor é: 12
    ```

    Funcionar "por sorte" é o que torna esse erro perigoso. Acessar fora do array é um **comportamento indefinido**: o programa pode mostrar o valor esperado, alterar outra variável sem avisar ou simplesmente quebrar. Em [Memória I](./memoria-1.md) veremos o que "acessar um elemento" realmente significa, o que vai nos ajudar a entender o porquê.

Podemos refatorar o código do problema da média das temperaturas com esses conceitos: trocamos as cinco variáveis diferentes por um único array de cinco elementos; depois, usamos os índices de `#!c 0` a `#!c 4` para acessar as temperaturas do primeiro ao quinto dia, trocando o sufixo pelo acesso aos elementos do array:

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

O problema continua: o código ainda não é expansível. Para resolvê-lo, é necessário usar os arrays junto às **estruturas de repetição**, mas antes, vamos ver uma maneira mais compacta de inicializar os elementos de um array.

## Inicialização

Assim como variáveis normais, se você declarar um array dentro de uma função e não atribuir valores aos seus elementos, eles conterão **valores imprevisíveis** (o "lixo de memória").

Podemos inicializar os elementos um por um (como vimos na seção acima) ou todos juntos no momento da declaração do array, com a seguinte sintaxe:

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

Reescrevendo o problema, temos:

```c
#include <stdio.h>

int main(void)
{
    double temperaturas[5] = {20.0, 21.0, 22.0, 23.0, 24.0};

    double soma = temperaturas[0] + temperaturas[1] + temperaturas[2] + temperaturas[3] + temperaturas[4];
    double media = soma / 5.0;

    printf("A média de temperatura é %g°C\n", media);

    return 0;
}
```

Também é possível usar uma **expressão como tamanho** do array, como o **valor de uma variável**. Esses arrays são chamados de "arrays de comprimento variável"; no código abaixo, a variável `#!c int total` é usada como o tamanho do array `#!c temperaturas`:

```c hl_lines="5-6"
#include <stdio.h>

int main(void)
{
    const int total = 5;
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

Mas ao declarar arrays dessa maneira, **não podemos inicializar o array com valores entre chaves** (motivo que veremos mais para frente).

!!! atenção

    Para o C, uma variável com `#!c const` **continua sendo uma variável**, e não um número fixo conhecido na compilação. Por isso, `#!c temperaturas[total]` é um array de comprimento variável, mesmo que `total` nunca mude. Em [Expandindo para mais dias](#expandindo-para-mais-dias) veremos os riscos desses arrays.

## Percorrendo um array com `#!c for`

???+ nota "Retomando a solução"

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

Em vez de acessar cada posição manualmente, podemos usar a variável de controle do `#!c for` como o **índice** do array. Primeiro, vamos usar um `#!c for` para **pedir** para o usuário digitar as temperaturas de apenas três dias, a partir da função `#!c leia_double` que vimos em [Funções](./funcoes.md):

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

Os índices dos arrays começam em `#!c 0`, portanto a variável de controle `i` também deve começar em `#!c 0`. É por isso que, ao informar ao usuário o dia da temperatura que ele deve digitar, somamos `#!c 1` a `i` (não faz sentido pedir pelo "dia 0"!). Como o array `temperaturas` não tem um elemento de índice `#!c 3`, `i` tem que ser **estritamente menor** que `#!c 3` (`#!c <`).

??? pergunta "Será que devo copiar e colar as funções `#!c leia`?"

    Embora eu tenha dito que copiar e colar código não é aconselhável neste curso, as funções do tipo `#!c leia` são uma exceção: a esta altura, o funcionamento delas já deve estar bem claro para você, então digitá-las de novo não traz vantagem. Mais para frente veremos um jeito de **organizar** todas essas funções em um arquivo e usá-las em diversos códigos! Mas por enquanto, você **pode copiar e colar**.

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

!!! bug "Erro por um (_off-by-one_)"

    Tente adivinhar quantas iterações vão acontecer no código a seguir:

    ```c
    #include <stdbool.h>
    #include <stdio.h>

    double leia_double(void);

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

    O código acima apresenta um erro muito sutil: trocamos o `#!c <` por `#!c <=`, o que faz o `#!c 3` ser usado como índice. Portanto, o laço roda quatro vezes e acessa um elemento que **não existe** no array, sem nenhum aviso do compilador.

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

        double soma = 0.0;
        for (int i = 0; i < 3; i++)
        {
            soma += temperaturas[i];
        }

        double media = soma / 3.0;

        printf("A média de temperatura é %g°C\n", media);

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

        double soma = 0.0;
        for (int i = 0; i < 3; i++)
        {
            printf("Digite a temperatura do dia %d.\n", i + 1);

            temperaturas[i] = leia_double();

            soma += temperaturas[i];
        }

        double media = soma / 3.0;

        printf("A média de temperatura é %g°C\n", media);

        return 0;
    }
    ```

<!-- FIX: Mostrar um exemplo onde a performance é diminuida por conta de mais de um for loop (contraponto). -->

A verdade é que as duas versões do código estão certas, mas cada uma tem sua vantagem. Quando usamos dois `#!c for`, cada seção do código passa a ter **uma responsabilidade única**, o que é muito útil para:

- Adicionar mais funcionalidades ao código, como exibir as temperaturas em ordem crescente ou decrescente e as maiores e menores durante um período personalizado.
- Testar cada parte separadamente.
- Clareza na leitura.

Ao usar apenas um `#!c for`, perdemos parte dessas vantagens, mas essa estratégia de concentrar cálculos em um único _loop_ **pode** fazer o código ficar mais eficiente - dependendo das **operações** feitas e do **comprimento** do array. Como estamos apenas somando poucos valores, a diferença de custo é desprezível; por isso, a primeira versão é a melhor para esse caso.

!!! info "Usando a segunda versão"

    Neste módulo estamos vendo como **agrupar** valores do **mesmo tipo**. Em [Structs](./structs.md) veremos como agrupar valores de **diferentes tipos**, o que vai nos possibilitar explorar melhor a segunda versão.

### Exercício

Crie um programa que verifique se um `valor` (armazenado na variável de mesmo nome) **existe** no array de cinco elementos chamado `idades`. Se existir, mostre o índice da **primeira** vez em que ele aparece. Os casos e as mensagens esperadas estão nos códigos e saídas abaixo:

!!! success "Caso o valor exista"

    Mesmo que o valor `#!c 22` esteja presente em `idades` **duas vezes**, apenas uma mensagem é exibida, com o índice da primeira.

    <div class="grid" markdown>

    ```c title="achar.c"
    const int valor = 22;
    const int idades[5] = {60, 18, 22, 34, 22};
    ```

    ```console title="Saída"
    $ ./achar
    Sim, o valor 22 está no índice 2 do array.
    ```

    </div>

!!! falha "Caso o valor **não** exista"

    <div class="grid" markdown>

    ```c title="achar.c"
    const int valor = 22;
    const int idades[5] = {8, 9, 10, 16, 21};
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
    const int valor = 22;
    const int idades[5] = {60, 18, 22, 34, 22};

    // ...

    return 0;
}
```

A **mesma** resposta deve funcionar para esses três casos de teste:

=== "Teste 1"

    ```c title="achar.c"
    const int valor = 10;
    const int idades[5] = {60, 18, 22, 34, 10};
    ```

    ```console title="Saída"
    $ ./achar
    Sim, o valor 10 está no índice 4 do array.
    ```

=== "Teste 2"

    ```c title="achar.c"
    const int valor = 18;
    const int idades[5] = {18, 22, 30, 40, 20};
    ```

    ```console title="Saída"
    $ ./achar
    Sim, o valor 18 está no índice 0 do array.
    ```

=== "Teste 3"

    ```c title="achar.c"
    const int valor = 12;
    const int idades[5] = {13, 14, 15, 16, 17};
    ```

    ```console title="Saída"
    $ ./achar
    Não, o valor 12 não está no array.
    ```

??? dica

    Guarde o índice encontrado em uma variável **fora** do `#!c for`: a variável `i` deixa de existir quando o laço termina. Que valor ela pode ter para indicar que **nada** foi encontrado?

??? resposta

    ```c
    #include <stdio.h>

    int main(void)
    {
        const int valor = 22;
        const int idades[5] = {60, 18, 22, 34, 22};

        const int nao_encontrado = -1; // Nenhum índice é negativo
        int indice_encontrado = nao_encontrado;

        for (int i = 0; i < 5 && indice_encontrado == nao_encontrado; i++)
        {
            if (idades[i] == valor)
            {
                indice_encontrado = i;
            }
        }

        if (indice_encontrado != nao_encontrado)
        {
            printf("Sim, o valor %d está no índice %d do array.\n", valor, indice_encontrado);
        }
        else
        {
            printf("Não, o valor %d não está no array.\n", valor);
        }

        return 0;
    }
    ```

    A condição do `#!c for` tem duas partes: ainda há elementos para olhar **e** ainda não encontramos o valor. Assim, o laço para logo na primeira ocorrência.

## Funções e Arrays

Temos uma última melhoria a fazer: refatorar o código usando funções. Como o programa está muito pequeno, pode parecer que essa etapa é irrelevante, mas logo logo você verá sua importância. Vamos começar com uma função que imprime os elementos de **qualquer** array do tipo `#!c int`.

Essa é a assinatura de uma função chamada `imprima_array` que recebe o array a ser impresso no parâmetro `array`:

```c
void imprima_array(int comprimento, int array[])
```

Além do próprio array, precisamos passar o seu **comprimento**. Essa é uma particularidade do C: dentro da função, não há como descobrir quantos elementos o array tem (veremos o porquê em [Memória I](./memoria-1.md)). Sem essa informação, não saberíamos onde parar, como mostra a definição a seguir:

```c
void imprima_array(int comprimento, int array[])
{
    for (int i = 0; i < comprimento; i++)
    {
        printf("%d: %d\n", i, array[i]);
    }
}
```

Para usar essa função dentro de outra, fazemos:

```c hl_lines="9"
#include <stdio.h>

void imprima_array(int comprimento, int array[]);

int main(void)
{
    int notas[5] = {5, 2, 3, 1, 4};

    imprima_array(5, notas);

    return 0;
}

// Definição de imprima_array ...
```

!!! dica "Dica de nomenclatura"

    Outros nomes comuns para a variável `comprimento` são: `quantidade`, `total`, `n` e `qtd`. Ao invés de usar abreviações, prefira nomes mais descritivos e apropriados para o contexto.

    Você pode pensar que o nome "tamanho" também pode ser usado, mas ele tem outro significado em C (que veremos mais para frente).

!!! atenção "O array não é copiado"

    Uma variável comum passada para uma função é **copiada**. Com arrays é diferente: a função trabalha sobre o **array original**, e o que ela alterar continua alterado depois que ela termina. É isso que permite a uma função **preencher** um array, como no exercício a seguir. O motivo também está em [Memória I](./memoria-1.md).

### Exercício 1

Refatore a última solução do problema da média de temperatura usando **funções** - com responsabilidades únicas. Pense em bons nomes e motivos para cada funcionalidade. Se a função receber arrays, não se esqueça de passar o comprimento também.

```c title="temp.c"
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

    double soma = 0.0;
    for (int i = 0; i < 3; i++)
    {
        soma += temperaturas[i];
    }

    double media = soma / 3.0;

    printf("A média de temperatura é %g°C\n", media);

    return 0;
}
```

??? info "Dica 1"

    O primeiro `#!c for` é um bom candidato para uma função chamada `leia_temperaturas`, por exemplo.

??? info "Dica 2"

    O segundo `#!c for` é um bom candidato para uma função chamada `calcula_soma_array`, `somatorio_array` ou algo nessa linha.

??? resposta

    === "Código"

        ```c title="temp.c"
        #include <stdbool.h>
        #include <stdio.h>

        double leia_double(void);

        void leia_temperaturas(int comprimento, double temperaturas[]);
        double somatorio_array(int comprimento, double array[]);

        int main(void)
        {
            double temperaturas[3];

            leia_temperaturas(3, temperaturas);

            double soma = somatorio_array(3, temperaturas);
            double media = soma / 3.0;

            printf("A média de temperatura é %g°C\n", media);

            return 0;
        }
        ```

    === "`#!c leia_temperaturas`"

        ```c
        void leia_temperaturas(int comprimento, double temperaturas[])
        {
            for (int i = 0; i < comprimento; i++)
            {
                printf("Digite a temperatura do dia %d.\n", i + 1);

                temperaturas[i] = leia_double();
            }
        }
        ```

    === "`#!c somatorio_array`"

        ```c
        double somatorio_array(int comprimento, double array[])
        {
            double soma = 0.0;
            for (int i = 0; i < comprimento; i++)
            {
                soma += array[i];
            }

            return soma;
        }
        ```

### Exercício 2

Com o código refatorado, leia um valor chamado `maior_que` do usuário e imprima **todas** as temperaturas do array maiores que essa variável.

Você precisa criar uma função para essa operação, mas pode começar escrevendo a lógica em `main` e passar para uma função depois.

=== "Existem temperaturas maiores"

    ```console hl_lines="11-12"
    $ ./temp
    Digite a temperatura do dia 1.
    > 20.5
    Digite a temperatura do dia 2.
    > -10
    Digite a temperatura do dia 3.
    > 7
    A média de temperatura é 5.83333°C
    Digite um valor de temperatura.
    > 5
    Essas são as temperaturas maiores que 5°C:
    20.5 7
    ```

=== "Não existem"

    ```console hl_lines="11-12"
    $ ./temp
    Digite a temperatura do dia 1.
    > -10.8
    Digite a temperatura do dia 2.
    > -5.2
    Digite a temperatura do dia 3.
    > 0
    A média de temperatura é -5.33333°C
    Digite um valor de temperatura.
    > 30
    Essas são as temperaturas maiores que 30°C:
    <vazio>
    ```

??? resposta

    === "Código"

        ```c title="temp.c" hl_lines="9 22-23 25-26"
        #include <stdbool.h>
        #include <stdio.h>

        double leia_double(void);
        void leia_temperaturas(int comprimento, double temperaturas[]);

        double somatorio_array(int comprimento, double array[]);

        void imprima_array_maior_que(int comprimento, double array[], double maior_que);

        int main(void)
        {
            double temperaturas[3];

            leia_temperaturas(3, temperaturas);

            double soma = somatorio_array(3, temperaturas);
            double media = soma / 3.0;

            printf("A média de temperatura é %g°C\n", media);

            printf("Digite um valor de temperatura.\n");
            double maior_que = leia_double();

            printf("Essas são as temperaturas maiores que %g°C:\n", maior_que);
            imprima_array_maior_que(3, temperaturas, maior_que);

            return 0;
        }
        ```

    === "`#!c imprima_array_maior_que`"

        ```c
        void imprima_array_maior_que(int comprimento, double array[], double maior_que)
        {
            bool existe_maior_que = false;

            for (int i = 0; i < comprimento; i++)
            {
                if (array[i] > maior_que)
                {
                    printf("%g ", array[i]);

                    existe_maior_que = true;
                }
            }

            if (existe_maior_que)
            {
                printf("\n");
            }
            else
            {
                printf("<vazio>\n");
            }
        }
        ```

    Perceba como a refatoração feita no exercício passado ajudou a manter uma boa estrutura da função `main`. Sem essas funções, a complexidade teria crescido tanto que o código ficaria difícil de ler. Compare essas duas versões da função `main`:

    === "Sem funções"

        ```c linenums="1"
        int main(void)
        {
            double temperaturas[3];

            for (int i = 0; i < 3; i++)
            {
                printf("Digite a temperatura do dia %d.\n", i + 1);

                temperaturas[i] = leia_double();
            }

            double soma = 0.0;
            for (int i = 0; i < 3; i++)
            {
                soma += temperaturas[i];
            }

            double media = soma / 3.0;

            printf("A média de temperatura é %g°C\n", media);

            printf("Digite um valor de temperatura.\n");
            double maior_que = leia_double();

            printf("Essas são as temperaturas maiores que %g°C:\n", maior_que);
            bool existe_maior_que = false;

            for (int i = 0; i < 3; i++)
            {
                if (temperaturas[i] > maior_que)
                {
                    printf("%g ", temperaturas[i]);

                    existe_maior_que = true;
                }
            }

            if (existe_maior_que)
            {
                printf("\n");
            }
            else
            {
                printf("<vazio>\n");
            }

            return 0;
        }
        ```

    === "Com funções"

        ```c linenums="1"
        int main(void)
        {
            double temperaturas[3];

            leia_temperaturas(3, temperaturas);

            double soma = somatorio_array(3, temperaturas);
            double media = soma / 3.0;

            printf("A média de temperatura é %g°C\n", media);

            printf("Digite um valor de temperatura.\n");
            double maior_que = leia_double();

            printf("Essas são as temperaturas maiores que %g°C:\n", maior_que);
            imprima_array_maior_que(3, temperaturas, maior_que);

            return 0;
        }
        ```

## Expandindo para mais dias

???+ nota "Retomando a última solução"

    Apenas a função `main` do exercício passado:

    ```c
    int main(void)
    {
        double temperaturas[3];

        leia_temperaturas(3, temperaturas);

        double soma = somatorio_array(3, temperaturas);
        double media = soma / 3.0;

        printf("A média de temperatura é %g°C\n", media);

        printf("Digite um valor de temperatura.\n");
        double maior_que = leia_double();

        printf("Essas são as temperaturas maiores que %g°C:\n", maior_que);
        imprima_array_maior_que(3, temperaturas, maior_que);

        return 0;
    }
    ```

O maior problema que impede expandir o cálculo da média para mais (ou até menos) dias no código acima é o comprimento do array ser um **valor mágico**. Note como o `#!c 3` é usado para declarar o array, passar o comprimento para as funções `somatorio_array` e `imprima_array_maior_que`, e calcular a `media`.

À primeira vista, usar arrays de comprimento variável é a melhor opção. Eles nos possibilitam **pedir** pelo **total de dias**, com a função `leia_int`, e alterar o comprimento do array de acordo:

```c hl_lines="11 13"
#include <stdio.h>
#include <stdbool.h>

int leia_int(void);

// Outras declarações ...

int main(void)
{
    printf("Digite o número de dias.\n");
    int dias = leia_int();

    double temperaturas[dias];

    leia_temperaturas(dias, temperaturas);

    double soma = somatorio_array(dias, temperaturas);
    double media = soma / dias;

    printf("A média de temperatura é %g°C\n", media);

    printf("Digite um valor de temperatura.\n");
    double maior_que = leia_double();

    printf("Essas são as temperaturas maiores que %g°C:\n", maior_que);
    imprima_array_maior_que(dias, temperaturas, maior_que);

    return 0;
}

// Definições ...
```

Essa é quase a melhor resposta; o problema é que arrays de comprimento variável **não devem** ser usados assim. Nas primeiras versões do C, esse tipo de declaração nem existia. Ele entrou na linguagem no padrão C99 e, no C11, passou a ser **opcional**: cada compilador decide se oferece ou não. Além disso, essa declaração é **perigosa**, porque o C não garante que haverá espaço para o array. O código a seguir pede um número, guarda em `total` e cria um array chamado `array` com esse comprimento:

```c
#include <stdbool.h>
#include <stdio.h>

int leia_int(void);

int main(void)
{
    printf("Digite o número de elementos.\n");
    const int total = leia_int();

    int array[total];

    for (int i = 0; i < total; i++)
    {
        array[i] = i;
    }

    printf("Array inicializado com sucesso!\n");

    printf("O último elemento é: %d\n", array[total - 1]);

    return 0;
}
```

Agora, veja o que acontece quando a variável `total` fica cada vez maior; a ideia é ver se o programa continua conseguindo criar o array à medida que `total` cresce.
Essas foram as simulações na minha máquina:

```console
$ ./main
Digite o número de elementos.
> 100
Array inicializado com sucesso!
O último elemento é: 99
```

```console
$ ./main
Digite o número de elementos.
> 1000
Array inicializado com sucesso!
O último elemento é: 999
```

...

```console
$ ./main
Digite o número de elementos.
> 1000000
Array inicializado com sucesso!
O último elemento é: 999999
```

E agora, ao adicionar mais um zero, o programa vai falhar:

```console hl_lines="4"
$ ./main
Digite o número de elementos.
> 10000000
Segmentation fault         (core dumped) ./main
```

Claro, ninguém vai medir a temperatura de dez milhões de dias. O curioso é que o computador nem está sem memória: dez milhões de `#!c int` ocupam cerca de 40 MB. O ponto exato da falha depende do sistema (no Windows, por exemplo, o limite costuma ser menor que no Linux). Além disso, a `#!c leia_int` aceita zero e números negativos, que não são comprimentos válidos.

### Por que o programa quebrou?

Ao declarar um array, pedimos que seja reservado um espaço na memória para ele. Acontece que o espaço disponível para as variáveis é **limitado**, e bem menor que a memória total do computador. Dez milhões de elementos não cabem nele.

A mensagem `Segmentation fault` significa, de forma simplificada, que o programa tentou usar uma parte da memória que não podia, e por isso foi encerrado.

O pior é que o programa **não tem como perceber** que o array não coube antes de quebrar. Para entender de onde vem esse limite, precisamos ver como a memória é organizada, em [Memória I](./memoria-1.md).

### Uma solução por enquanto: reservar o máximo

Em vez de criar um array do tamanho que o usuário pedir, criamos um com o **maior comprimento** que o programa aceita, e usamos `dias` para saber quantas posições foram **preenchidas**:

```c hl_lines="4 10 13"
#include <stdbool.h>
#include <stdio.h>

#define MAXIMO_DIAS 365

// Declarações ...

int main(void)
{
    double temperaturas[MAXIMO_DIAS];

    printf("Digite o número de dias (de 1 a %d).\n", MAXIMO_DIAS);
    int dias = leia_int_entre(1, MAXIMO_DIAS);

    leia_temperaturas(dias, temperaturas);

    double soma = somatorio_array(dias, temperaturas);
    double media = soma / dias;

    printf("A média de temperatura é %g°C\n", media);

    // ...

    return 0;
}
```

O `#!c #define` cria um nome para um valor: antes de compilar, cada `MAXIMO_DIAS` do código é trocado por `365`. Não usamos `#!c const int` aqui porque, como vimos, o array voltaria a ser de comprimento variável.

Essa solução tem um custo: se o usuário tiver só 3 dias, sobram posições sem uso, e mais de 365 não é possível. Veremos em [Memória II](./memoria-2.md) como pedir exatamente a quantidade de memória necessária.

??? pergunta "Curiosidade: Por que o primeiro índice é o `#!c 0`?"

    Em C, o motivo é o **deslocamento**: o índice diz quantos elementos pular a partir do início do array (veremos isso com detalhes em [Memória I](./memoria-1.md)). Mas existe um segundo argumento, independente da memória, vindo da matemática.

    Em 1982, uma década depois da criação do C, [Edsger W. Dijkstra](https://en.wikipedia.org/wiki/Edsger_W._Dijkstra) escreveu o artigo [Why numbering should start at zero](https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD831.html). Ele não foi o motivo da escolha do C, mas explica por que ela se mostrou uma boa convenção. Abaixo está um resumo da ideia dele, com exemplos em C.

    Existem quatro jeitos de escrever a sequência $2, 3, 4, 5$ com desigualdades, onde $i$ é um número inteiro:

    - **a)** $2 \le i \lt 6$
    - **b)** $1 \lt i \le 5$
    - **c)** $2 \le i \le 5$
    - **d)** $1 \lt i \lt 6$

    **Limite inferior: prefira o `≤`.** Nas opções b) e d) o limite inferior é excluído. Para uma sequência que começa no menor número natural, o $0$, isso exige um limite **negativo**:

    - b) $-1 \lt i \le 2$
    - d) $-1 \lt i \lt 3$

    O $-1$ nem é um número natural, o que é feio. Sobram a) e c).

    **Limite superior: prefira o `<`.** Na opção c) o limite superior é incluído. Quando a sequência começa em $0$ e fica **vazia**, isso também exige um limite negativo:

    - a) $0 \le i \lt 0$
    - c) $0 \le i \le -1$

    Sobra a opção a), que é a forma que usamos nos `#!c for` loops.

    **Começar em `#!c 0` ou em `#!c 1`?** Com a opção a), uma sequência de `total` elementos é $0 \le i \lt total$ começando em $0$, mas $1 \le i \lt total + 1$ começando em $1$. Esse `#!c + 1` é o que "suja" o código:

    === "Começando em `#!c 0`"

        ```c
        const int total = 10;

        for (int i = 0; i < total; i++)
        {
            printf("%d ", i);
        }

        printf("\n");
        ```

    === "Começando em `#!c 1`"

        ```c
        const int total = 10;

        for (int i = 1; i < total + 1; i++)
        {
            printf("%d ", i);
        }

        printf("\n");
        ```

    Começando em $0$, a diferença entre os limites é exatamente a quantidade de elementos, e duas faixas vizinhas, como $0 \le i \lt 3$ e $3 \le i \lt 6$, se encaixam sem repetir nem pular nenhum índice.

    > Esse argumento é sobre **notação**, e não prova que começar em 1 está errado - linguagens como Lua, MATLAB e Fortran começam em 1. Em C, o que decide é o deslocamento.

# Variáveis II

<!-- TODO: Falar sobre:
    - RAM e disco: o que você já escreveu, um pouco mais curto.
    - Bytes e endereços: a sua analogia das caixas. Cabe uma nota histórica: o byte nem sempre teve 8 bits, e esse padrão se consolidou com o IBM System/360, em 1964.
    - Tamanho dos tiposk: sizeof, e um int ocupando 4 bytes vizinhos.
    - Endereço de uma variável: & e %p, com só o necessário de hexadecimal. Expandir o exemplo da stack para três variáveis: uma `int`, outra `double` e `char`.
    - Limites: ligue com os $2^n$ valores que você já explicou. O char letra = 'á'; é um bom exemplo de algo que não cabe, e resolve um item aberto do TABS.md.
    - Cópia: depois de b = a;, mudar b não muda a, porque são lugares diferentes.
-->

Vimos em [Variáveis](./variaveis.md) que declarar uma variável "**reserva espaço** na memória", mas o que isso significa? Veremos de uma maneira bem simplificada como essa reserva acontece; em [Funções](./funcoes.md) e [Memória I](./memoria-1.md) veremos mais detalhes.

## Os tipos de memória

O computador basicamente usa dois tipos de memória, uma para **guardar** e outra para **trabalho**:

- O HD e o SSD guardam os arquivos. Eles são **não voláteis**, ou seja, mantêm os dados mesmo sem energia.
- A RAM é onde os programas rodam. Ela é **volátil**, porque perde os dados quando o computador é desligado.

O processador lê e escreve **diretamente** na RAM, mas não no disco, porque a RAM é muito mais rápida. Se ela levasse 1 segundo para responder, um SSD levaria alguns minutos. Por isso, ao executar `./main`, o sistema operacional copia o programa do disco para a RAM, e é **na RAM que as variáveis vivem**.

## Blocos e endereços

!!! nota

    Lembre-se de que **1 bit** é um valor que pode ser `0` ou `1`; **1 byte** nada mais é do que um conjunto de 8 bits.

Pense na RAM como uma sequência de "blocos" bem pequenos que ficam um ao lado do outro e formam uma grande lista. Cada bloco tem um **tamanho fixo**, determinado pelo _hardware_, e nos computadores modernos ele é de **1 byte**.

Cada um desses bytes possui um **endereço** único - que é um **número** usado para identificá-lo na memória, ou seja, um **índice**. A quantidade de bytes disponíveis depende do tamanho da memória RAM disponível.

A imagem abaixo é uma ótima visualização da memória RAM: dentro de cada "caixa" há um byte; acima está o endereço desse byte, que vai de `0` até `n - 1`, totalizando `n` bytes.

O terceiro byte (endereço `2`) está em destaque, ele _pode_ ser a letra "C" ou o número `#!c 67`.

![Memória RAM como uma sequência de números](../assets/imagens/arrays/memoria-dec-claro.webp#only-light)
![Memória RAM como uma sequência de números](../assets/imagens/arrays/memoria-dec-escuro.webp#only-dark)

Os mesmos valores em **binário** são:

![Memória RAM como uma sequência de bytes](../assets/imagens/arrays/memoria-bin-claro.webp#only-light)
![Memória RAM como uma sequência de bytes](../assets/imagens/arrays/memoria-bin-escuro.webp#only-dark)

Na realidade, o valor de `n` é muito grande. Uma memória RAM de 4 Giga bytes - tamanho considerado pequeno para um PC atual - possui por volta de **4 bilhões** de bytes. Como o último endereço vale `n - 1`, para essa memória RAM o último endereço seria $4 \times 10^9 - 1$, que vale $3999999999$.

!!! info "O byte nem sempre teve 8 bits"

    A palavra _byte_ foi criada em 1956 por Werner Buchholz, um engenheiro da IBM. Naquela época, o tamanho de um byte mudava de uma máquina para outra, e 6 bits era um valor comum. O padrão de 8 bits se consolidou com o **IBM System/360**, em 1964, uma família de computadores que fez muito sucesso. Até hoje o C só exige que um byte tenha **pelo menos** 8 bits.

<!-- TODO: Essa explicação sobre os tipos de informações armazenadas deve ficar aqui? -->

## Variáveis na memória

Os tipos primitivos também são sequências de bytes, mas cada tipo tem um tamanho **fixo**, definido pelo compilador de acordo com o computador para o qual ele gera o programa. O operador `#!c sizeof`, do inglês "tamanho de", informa o tamanho em bytes de um tipo. No código abaixo, imprimimos o tamanho de um `#!c int` com o formatador `%zu`:

```c title="tamanho.c"
#include <stdio.h>

int main(void)
{
    printf("Tamanho do int: %zu bytes\n", sizeof(int));
    return 0;
}
```

A saída, na maioria dos computadores, será a seguinte:

```console
$ gcc -Wall -o tamanho tamanho.c
$ ./tamanho
Tamanho do int: 4 bytes
```

??? pergunta "Por que na _maioria dos computadores_?"

    Em [Memória I](./memoria-1.md), veremos que a linguagem C não define os tamanhos dos tipos, mas sim os **tamanhos mínimos**. Esse mesmo código em um [Arduino Uno](https://docs.arduino.cc/hardware/uno-rev3) irá imprimir 2 bytes, e não 4.

O `#!c sizeof` também aceita uma variável, e nesse caso informa o tamanho do **tipo** dela:

```c title="tamanho.c" linenums="1"
#include <stdio.h>

int main(void)
{
    int idade = 10;

    printf("Tamanho de idade (do tipo int): %zu bytes\n", sizeof(idade));

    printf("Idade vale: %d anos\n", idade);

    return 0;
}
```

```console
$ gcc -Wall -o tamanho tamanho.c
$ ./tamanho
Tamanho de idade (do tipo int): 4 bytes
Idade vale: 10 anos
```

Esses quatro bytes da variável `idade` não ficam em qualquer lugar. Nos computadores comuns, as variáveis declaradas dentro de funções (nesse caso, a `main`) ficam em uma região da memória RAM chamada **pilha** (ou _stack_, em inglês). O motivo do nome vai fazer sentido em [Funções](./funcoes.md).

Reservar espaço não apaga o que já estava nesses bytes. É por isso que uma variável sem valor inicial guarda o **lixo de memória** que vimos em [Variáveis](./variaveis.md#inicializacao).

### Endereços das variáveis

Para descobrir o **endereço** de uma variável, usamos o operador `#!c &`, e para imprimi-lo usamos o `%p` no `#!c printf`:

```c title="endereco.c"
#include <stdio.h>

int main(void)
{
    int idade = 10;

    printf("Endereço de idade: %p\n", &idade);

    return 0;
}
```

```console title="Possível saída"
$ gcc -Wall -o endereco endereco.c
$ ./endereco
Endereço de idade: 0x7fff67be3ba4
```

Rode o programa algumas vezes e perceberá que o endereço muda, porque o sistema operacional escolhe um lugar diferente a cada execução. Como o `#!c int` tem 4 bytes, o valor mostrado é o endereço do **primeiro** deles.

O `0x` no começo avisa que o número está em **hexadecimal**, um sistema que conta com 16 símbolos. São os dígitos de `0` a `9` e depois as letras de `a` a `f`, que valem de 10 a 15. Ou seja, depois do `9` vem o `a`, e só depois do `f` é que "vai um".

!!! nota

    Esse número é maior do que a quantidade de bytes de uma RAM de 4 GB porque o programa enxerga **endereços virtuais**, que veremos em [Memória I](./memoria-1.md).

### Três variáveis

Agora vamos colocar três variáveis de tipos diferentes na pilha, um `#!c int`, um `#!c double` e um `#!c char`:

```c title="pilha.c"
#include <stdio.h>

int main(void)
{
    int idade = 12;
    double temperatura = 21.4;
    char inicial = 'N';

    printf("idade:       %p (%zu bytes)\n", &idade, sizeof(idade));
    printf("temperatura: %p (%zu bytes)\n", &temperatura, sizeof(temperatura));
    printf("inicial:     %p (%zu bytes)\n", &inicial, sizeof(inicial));

    return 0;
}
```

Essa foi a saída na minha máquina:

```console title="Possível saída"
$ gcc -Wall -o pilha pilha.c
$ ./pilha
idade:       0x7ffd3703e12c (4 bytes)
temperatura: 0x7ffd3703e130 (8 bytes)
inicial:     0x7ffd3703e12b (1 bytes)
```

Podemos desenhar a memória como uma **grade**, em que cada quadrado é 1 byte. O começo dos endereços é igual nas três variáveis, por isso ele foi abreviado para `0x...`:

```
              +0   +1   +2   +3   +4   +5   +6   +7
            +----+----+----+----+----+----+----+----+
  0x...128  |    |    |    | 'N'|        12         |
            +----+----+----+----+----+----+----+----+
  0x...130  |                 21.4                  |
            +----+----+----+----+----+----+----+----+
```

O `inicial` ficou **antes** do `idade`, mesmo sendo declarado por último. Isso acontece porque a linguagem C não obriga o compilador a seguir a ordem das declarações. O que vale sempre é que os bytes de uma mesma variável ficam **juntos**.

## Os limites de cada tipo

Como vimos em [Quantos valores cabem em n bits?](./variaveis.md#quantos-valores-cabem-em-n-bits), com $n$ bits conseguimos formar $2^n$ valores diferentes. Como cada tipo tem um número fixo de bytes, ele também tem um **limite**:

- Um `#!c char` tem 1 byte, ou seja, $2^8 = 256$ valores.
- Um `#!c int` de 4 bytes tem $2^{32}$ valores, cerca de 4,3 bilhões. Metade fica para os negativos, por isso o maior `#!c int` é $2147483647$.

E o que acontece quando tentamos guardar algo que não cabe? Em [E os acentos?](./variaveis.md#e-os-acentos), vimos que o `á` ocupa mais de 1 byte em UTF-8. Vamos forçar esse valor dentro de um `#!c char`:

```c title="acento.c"
#include <stdio.h>

int main(void)
{
    char letra = 'á';

    printf("Código: %d\n", letra);

    return 0;
}
```

```ansi-color title="Compilando"
$ gcc -Wall -o acento acento.c
[01macento.c:[m In function ‘[01mmain[m’:
[01macento.c:5:18:[m [01;35mwarning: [mmulti-character character constant [[01;35m-Wmultichar[m]
    5 |     char letra = [01;35m'á'[m;
      |                  [01;35m^~~[m
[01macento.c:5:18:[m [01;35mwarning: [moverflow in conversion from ‘[01mint[m’ to ‘[01mchar[m’ changes value from ‘[01m50081[m’ to ‘[01m-95[m’ [[01;35m-Woverflow[m]
```

```console title="Saída"
$ ./acento
Código: -95
```

O `á` é formado por dois bytes, que valem `#!c 195` e `#!c 161`. O GCC junta os dois em um número só, $195 \times 256 + 161 = 50081$, e avisa que há **mais de um caractere** entre as aspas simples (_multi-character_).

Como o `#!c char` só tem 8 bits, `#!c 50081` não cabe nele. O GCC chama isso de _overflow_, do inglês "transbordar", e guarda apenas o **último byte**, que é o `#!c 161`. Na maioria dos PCs o `#!c char` também aceita números negativos, por isso esses mesmos 8 bits são lidos como `#!c -95`, que é $161 - 256$. Em outros computadores a saída pode ser `#!c 161`.

O programa compila e roda, mas o acento foi perdido. Veremos como trabalhar com acentos em [Strings](./strings.md).

## Copiando variáveis

O que acontece com `a` se copiarmos o seu valor para `b` e depois mudarmos `b`?

```c title="copia.c"
#include <stdio.h>

int main(void)
{
    int a = 10;
    int b = 0;

    b = a;
    b = 20;

    printf("a = %d, em %p\n", a, &a);
    printf("b = %d, em %p\n", b, &b);

    return 0;
}
```

```console title="Possível saída"
$ gcc -Wall -o copia copia.c
$ ./copia
a = 10, em 0x7ffef4365360
b = 20, em 0x7ffef4365364
```

O `a` continua valendo `#!c 10`. A linha `#!c b = a;` **copia** os bytes que estão em `a` para os bytes de `b`, e a ligação entre os dois termina aí. Como `a` e `b` têm endereços diferentes, mudar um deles não muda o outro.

## Exercício

Responda **antes** de escrever o programa:

```c
int a = 5;
double b = 2.5;
char c = 'x';
int d = a;

d = 8;
```

1. Quantos bytes, no mínimo, essas quatro variáveis ocupam?
2. Quanto vale `a` no final?
3. `#!c &a` e `#!c &d` podem mostrar o mesmo endereço?
4. Se `a` começar no endereço `0x1000`, quais endereços os bytes dela ocupam?

Depois, complete o programa, imprima os tamanhos, os valores e os endereços, e compare com as suas respostas.

??? resposta

    Considerando um `#!c int` de 4 bytes:

    1. São $4 + 8 + 1 + 4 = 17$ bytes. O compilador pode deixar espaços entre as variáveis, por isso a pilha pode usar mais do que isso.
    2. `a` continua valendo `#!c 5`, porque `d` recebeu apenas uma cópia.
    3. Não, porque as duas existem ao mesmo tempo e cada uma tem os seus próprios bytes.
    4. Ela ocupa `0x1000`, `0x1001`, `0x1002` e `0x1003`.

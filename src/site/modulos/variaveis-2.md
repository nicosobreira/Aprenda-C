---
status: andamento
---

# Variáveis II

<!-- TODO: Falar sobre:
- RAM e disco: o que você já escreveu, um pouco mais curto.
- Bytes e endereços: a sua analogia das caixas. Cabe uma nota histórica: o byte nem sempre teve 8 bits, e esse padrão se consolidou com o IBM System/360, em 1964.
- Tamanho dos tipos: sizeof, e um int ocupando 4 bytes vizinhos.
- Endereço de uma variável: & e %p, com só o necessário de hexadecimal.
- Limites: ligue com os $2^n$ valores que você já explicou. O char letra = 'á'; é um bom exemplo de algo que não cabe, e resolve um item aberto do TABS.md.
- Cópia: depois de b = a;, mudar b não muda a, porque são lugares diferentes.
- Lixo de memória: agora dá para explicar que os bytes reservados ainda guardam o que estava lá.
-->

<!-- TODO: Fazer uma explicação da memória inspirada no CS50. -->

Vimos em [Variáveis](./variaveis.md) que declarar uma variável "**reserva espaço** na memória", mas o que isso significa? Veremos de uma maneira bem simplificada como essa reserva acontece; em [Funções](./funcoes.md) e [Memória I](./memoria-1.md) veremos mais detalhes.

### Os tipos de memória

O computador tem dois tipos principais de memória:

- As **não voláteis**, como um HD e SSD, mantêm os dados mesmo sem energia.
- E as **voláteis**, como a RAM, que perdem os dados ao desligar o computador, pois guardam os bits em circuitos que precisam de energia constante.

O processador lê e escreve **diretamente** na RAM, mas não no disco - já que acessos na RAM são muito mais rápidos que de um SDD: se a RAM levasse 1 segundo para responder, um SSD levaria alguns minutos. Ao executar `./main`, o sistema operacional copia o programa do disco para a RAM, e é **na RAM que as variáveis vivem**.

### Blocos e endereços

!!! nota

    Lembre-se de que **1 bit** é um valor que pode ser `0` ou `1`; **1 byte** nada mais é do que um conjunto de 8 bits.

Pense na RAM como uma sequência de "blocos" bem pequenos que ficam um ao lado do outro e formam uma grande lista. Cada bloco tem um **tamanho fixo**, determinado pelo _hardware_, e nos computadores modernos ele é de **1 byte**.

Cada um desses bytes possui um **endereço** único - que é um **número** usado para o identificá-lo na memória, ou seja, um **índice**. A quantidade de bytes disponíveis depende do tamanho da memória RAM disponível.

A imagem abaixo é uma ótima visualização da memória RAM: dentro de cada "caixa" há um byte; acima está o endereço desse byte, que vai de `0` até `n - 1`, totalizando `n` bytes.

O terceiro byte (endereço `2`) está em destaque, ele _pode_ ser a letra "C" ou o número `#!c 67`.

![Memória RAM como uma sequência de números](../assets/imagens/arrays/memoria-dec-claro.webp#only-light)
![Memória RAM como uma sequência de números](../assets/imagens/arrays/memoria-dec-escuro.webp#only-dark)

Os mesmos valores em **binário** são:

![Memória RAM como uma sequência de bytes](../assets/imagens/arrays/memoria-bin-claro.webp#only-light)
![Memória RAM como uma sequência de bytes](../assets/imagens/arrays/memoria-bin-escuro.webp#only-dark)

Na realidade, o valor de `n` é muito grande. Uma memória RAM de 4 Giga bytes - tamanho considerado pequeno para um PC atual - possui por volta de **4 bilhões** de bytes. Como o último endereço vale `n - 1`, para essa memória RAM o último endereço seria $4 \times 10^9 - 1$, que vale $3999999999$.

### Variáveis na memória

No final das contas, dados como fotos, vídeos e até os próprios programas são armazenados em bits. Por exemplo:

- Os arquivos de texto, como o `.c` e `.txt`, são **sequências de carácteres**.
- Cada pixel em uma foto pode ser representado usando diferentes intensidades de vermelho, verde e azul - esse é o padrão chamado RGB. O interessante é que cada uma dessas componentes pode ser representado com **1 byte**; com isso 1 pixel é representado por 3 bytes, com intensidades que variam de 0 a 255. Portanto, uma foto com 1000 pixels pode ser representada como uma sequência de 3000 bytes.

Até os tipos primitivos só são uma sequência de bytes, só que diferente dos exemplos acima, os tamanhos deles são **fixos**; definidos pelo sistema operacional. O operador `#!c sizeof`, do inglês "tamanho de", é usado para pegar o tamanho em bytes de um tipo. No código abaixo, imprimimos o tamanho de um `#!c int` com o formatador `%zu`:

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
$ gcc -o tamanho tamanho.c
$ ./tamanho
Tamanho do int: 4 bytes
```

??? pergunta "Por que na *maioria dos computadores*?"

    Em [Memória I](./memoria-1.md), veremos que a linguagem C não define os tamanhos dos tipos, mas sim os **tamanhos mínimos**. Esse mesmo código em um [Arduino Uno](https://docs.arduino.cc/hardware/uno-rev3) irá imprimir 2 bytes, e não 4.

Também é possível ler o tamanho dos **tipos** das variáveis da seguinte maneira:

```c title="tamanho.c"
#include <stdio.h>

int main(void)
{
    int idade = 10;

    printf("Tamanho de idade (do tipo int): %zu bytes\n", sizeof(idade));

    return 0;
}
```

<!-- TODO: Adicionar representação em grade da memória no exemplo a cima. -->

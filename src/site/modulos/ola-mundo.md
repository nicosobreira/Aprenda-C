# Olá, Mundo

Vamos começar escrevendo um programa que mostra a mensagem "Olá, Mundo!" na tela. Ele vai mostrar regras básicas da linguagem C.

Antes de escrever o programa em si, é necessário entender como usar o Visual Studio Code e o GCC para escrever, compilar e executar programas.

## Como Organizar seus Códigos

Essa é a regra que usaremos por todo o curso: **a cada novo módulo, crie uma nova pasta com o nome do módulo**. Isso evita que os arquivos de módulos diferentes se misturem, e já aproveitamos para praticar o uso do terminal.

Abra o VS Code e, dentro dele, abra o terminal integrado com o atalho ++ctrl+'`'++ (ou pelo menu **Terminal > New Terminal**).

??? windows "No Windows"

    Configure o terminal integrado do VS Code para usar o **PowerShell** por padrão, já que os comandos ensinados neste curso foram pensados para ele, não para o Prompt de Comando (`cmd`). Para isso, aperte ++ctrl+shift+p++, digite `Terminal: Select Default Profile` e escolha `PowerShell` na lista. Feche o terminal aberto e abra um novo para a mudança ter efeito.

Com o terminal aberto, crie uma pasta chamada `intro` (o nome desse primeiro módulo) e entre nela:

```bash
mkdir intro
cd intro
```

O comando `mkdir` (de _make directory_) cria uma pasta nova, e o `cd` (de _change directory_) entra dentro dela. A partir de agora, todo comando que rodarmos no terminal vai valer **dentro** dessa pasta `intro`. Esse mesmo padrão se repete nos próximos módulos: ao chegar em Variáveis, por exemplo, você criaria uma pasta `variaveis`, e assim por diante.

## Criando e Editando Arquivos

Para criar e abrir arquivos, use o comando `code`, seguido do nome do arquivo:

```bash
code main.c
```

Se o arquivo `main.c` ainda não existir, o VS Code o cria automaticamente e já abre ele para edição. Esse comando, `code <arquivo>`, vai valer para o resto do curso: sempre que um capítulo pedir para criar um arquivo, use-o dentro da pasta certa.

Por ora, copie e cole isso dentro de `main.c`:

```c title="main.c"
int main(void)
{
    return 0;
}
```

Esse é um programa que **não faz nada**, só é necessário para o próximo passo.

## Compilando com o GCC

!!! dica

    Antes de compilar os programas, não se esqueça de **salvá-los**! Para isso use o atalho ++ctrl+s++ ou, ainda melhor, ative a opção de *Salvar Automaticamente* dentro do VS Code da seguinte maneira: abra o menu de **Configurações** apertando ++ctrl+','++, pesquise por "*Auto Save*" e selecione a opção "*After Delay*".

O computador não entende C diretamente, é necessário **traduzi-lo** para um *executável* - usando o compilador instalado anteriormente, o GCC.

Ainda no terminal, **dentro da pasta `intro`**, e com o `main.c` **já salvo**, rode:

```bash
gcc -o main main.c
```

Vamos entender essa linha, pedaço por pedaço:

- `gcc`: é o programa que vai compilar o código.
- `main.c`: é o arquivo de código-fonte que queremos compilar.
- `-o main`: diz ao GCC qual nome deve ser dado ao **executável gerado**. Sem essa opção, o GCC usaria um nome genérico. Aqui, escolhemos chamar o nosso de `main`, mas poderia ser qualquer outro.

??? windows "No Windows"

    O GCC adiciona a extensão `.exe` automaticamente ao nome escolhido, então o executável se chamará `main.exe`, mesmo você tendo digitado só `main` no comando.

Se tudo ocorrer bem, esse comando **não imprime nada** no terminal, apenas cria o arquivo executável na mesma pasta. Se houver algum erro no seu código, o GCC vai mostrar mensagens indicando a linha e o motivo do erro.

## Executando o Programa

Por fim, para rodar o programa que acabamos de compilar:

```bash
./main
```

Nesse caso, o nosso programa **não deve fazer nada** mesmo.

!!! atenção

    Repare no `./` antes do nome do executável. Isso indica ao terminal que o programa está na **pasta atual**, e não em algum outro lugar do sistema. Sem esse prefixo, o terminal não vai encontrar o `main`.

O ciclo de **editar com `code`, compilar com `gcc` e executar com `./main`** vai se repetir em praticamente todo capítulo do curso, então vale a pena se acostumar com ele desde já.
Você também pode usar as teclas "Seta para Cima" e "Seta para Baixo" para navegar pelo **histórico de comandos** - que são os últimos comandos executados no terminal.

---

Agora sim, vamos escrever o programa "Olá, Mundo!". Ao final, vamos ver erros de compilação comuns e como resolvê-los.

## Código

Esse é o programa "Olá, Mundo!" em C:

```c title="ola-mundo.c"
#include <stdio.h>

int main(void)
{
    printf("Olá, Mundo!\n");

    return 0;
}
```

> O nome **ola-mundo.c** em cima desse bloco de código é o nome do arquivo.

Ao longo do curso, usarei da seguinte sintaxe para **mostrar o uso do terminal**:

```console
$ gcc -o ola ola-mundo.c
$ ./ola
Olá, Mundo!
```

Nesse caso, estou mostrando os passos para compilar e executar o programa. O sinal de cifrão (`$`) representa o **comando** executado, abaixo está sua **saída**.

Vamos entender esse código começando pela função `main` — o coração de todo programa em C.

## main

É uma função especial dentro do C; ela é o **ponto inicial** de nosso programa, por isso o nome "main", do inglês, principal.

As funções em C são semelhantes às da matemática. Dentro dos parênteses são colocados os parâmetros da função: quando escrevemos `f(x)`, dizemos que `x` é um parâmetro da função `f`. Nesse caso, os parênteses contêm a palavra `#!c void`, indicando que essa função não recebe nenhum argumento. É importante salientar que nem sempre esse é o caso; a função `main` pode sim receber parâmetros, mas veremos isso mais para frente.

O `#!c int` é usado para indicar que essa função **retornará** um valor do tipo _inteiro_ em algum momento da execução da função `main`. Esse valor é retornado com o `#!c return`; ele vai para o **sistema operacional** e mostra se o programa executou corretamente, retornando `#!c 0`, ou falhou em algum momento, retornando um valor diferente de `#!c 0`, como `#!c 1` ou `#!c 128`. Diferentes números indicam diferentes erros.

O comando `#!c return` encerra a função na mesma hora. Se você colocar o `#!c return 0;` antes do `#!c printf`, como no código a seguir, o programa fechará imediatamente e o texto nunca será exibido. Faça esse teste antes de continuar.

```c title="ola-mundo.c"
#include <stdio.h>

int main(void)
{
    return 0;

    printf("Olá, Mundo!\n");
}
```

Após os parênteses, temos as chaves. Elas indicam a definição da função, que é todo o código que será executado quando a função for chamada, ou seja, quando o programa for executado. Diferente das outras funções, a função `main` é chamada automaticamente ao rodarmos o nosso programa.

### Formatação do código

Você pode escrever a função da seguinte maneira:

```c
int main(void) {
    ...
}
```

E está tudo certo. A linguagem C é bem flexível quanto ao modo como escolhemos formatar o nosso código. O estilo acima é chamado de **K&R**, já o que vamos usar ao longo do curso quebra uma linha para a abertura das chaves: é o estilo chamado de **Allman**.

## include

Você deve estar se perguntando: de onde vem a função `#!c printf`? Nós não escrevemos o código dela em lugar nenhum!

A resposta é a **Biblioteca Padrão do C**: um conjunto de funções prontas que já vêm junto com a linguagem, para tarefas comuns, como exibir texto na tela ou ler dados do usuário. Pense nela como uma caixa de ferramentas: em vez de cada programador precisar inventar sua própria forma de escrever no terminal, a Biblioteca Padrão já oferece essa ferramenta pronta, chamada `#!c printf`, para todo mundo usar.

Essas ferramentas ficam organizadas em arquivos chamados de _**headers**_ (do inglês, "cabeçalhos"), reconhecidos pela extensão `.h`. Cada header guarda um grupo de funções parecidas entre si. O header `#!c stdio.h`, por exemplo, guarda as funções de entrada e saída (**i**nput/**o**utput), como o `#!c printf` e o `#!c scanf`.

O `#!c #include <stdio.h>` é o que **libera o uso** dessas funções no nosso código. Sem essa linha, o compilador não saberia o que é `#!c printf`, e o programa não compilaria.

!!! nota

    Falaremos sobre o porquê de usarmos os símbolos `<>` mais para frente.

## `printf`

A função `printf` **imprime** (_print_) textos **formatados** (_f_) no terminal. Nós veremos os diferentes tipos de formatação em [Variáveis](./variaveis.md), mas o que você precisa saber agora é que o `printf` escreve o texto "Olá, Mundo!" no terminal.

Nós precisamos colocar esse `#!c \n`, lido como "barra **n**ova linha", no final para quebrar a linha. Tire ele e veja como a saída sai meio grudada.

O ponto e vírgula indica o **fim de um comando**, que nesse caso é a chamada da função `printf` e no `#!c return`. O ponto e vírgula seria como o **ponto final** da língua portuguesa, no sentido que ambos indicam o **final de uma ideia** - uma conclusão. Sem ele o compilador irá tentar ler como um único comando tudo o que vem desde o `#!c printf` até o próximo ponto e vírgula, ou seja, até `#!c return 0;`, o que vai gerar um erro (que veremos logo em seguida).

## Mensagens de Compilação

À primeira vista, as mensagens de compilação são assustadoras e difíceis de decifrar, quando não sabemos como lê-las! Vamos analisar diversos erros comuns, e ao final, espero que você veja como as mensagens de compilação ajudam a identificar e corrigir erros.

Antes de continuarmos verifique a sua versão do seu GCC, com o comando `gcc --version`, sua saída deve indicar a versão 16, como a seguir:

```console
$ gcc --version
gcc (GCC) 16.2.0
Copyright (C) 2026 Free Software Foundation, Inc.
This is free software; see the source for copying conditions.  There is NO
warranty; not even for MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
```

Caso sua versão seja diferente algumas mensagens do compilador podem aparecer diferentes. Você pode continuar, mas tenha isso em mente.

### Esquecer o ponto e vírgula

Execute o comando `gcc -o main main.c` e veja o que acontece quando esquecemos de colocar o `;` ao final do `#!c printf`.

```c title="main.c" hl_lines="5"
#include <stdio.h>

int main(void)
{
    printf("Olá, Mundo!\n")

    return 0;
}
```

```ansi-color title="Saída"
$ gcc -o main main.c
[01mmain.c:[m In function ‘[01mmain[m’:
[01mmain.c:5:28:[m [01;31merror: [mexpected ‘[01m;[m’ before ‘[01mreturn[m’
    5 |     printf("Olá, Mundo!\n")
      |                            [01;31m^[m
      |                            [32m;[m
    6 |
    7 |         [32mreturn[m 0;
      |         [32m~~~~~~[m
```

Parece muita coisa, mas a saída sempre segue o mesmo padrão. Vamos ler a saída com calma, de cima para baixo.

#### 1. Onde: `main.c: In function ‘main’:`

A primeira linha indica a **localização** do erro, ou seja, em qual **arquivo** e em qual **função** o erro foi encontrado. Nesse caso é a função `main` dentro do arquivo `main.c`.

#### 2. Localização: `main.c:5:28`

Sabemos que o erro está no arquivo `main.c`, função `main`, mas onde, em específico? Nessa linha, o compilador nos informa novamente em qual arquivo o erro ocorreu e ainda informa a **linha** e **coluna** do erro, seguindo o seguinte padrão: `arquivo:linha:coluna`. Nesse caso, o erro está na **linha 5**, **coluna 28** de `main.c`. Note que a linha 5 é onde o `printf` começa, e a coluna 28 é onde não colocamos o `;`.

#### 3. Gravidade: `error`, `warning` e `note`

Os trechos passados da mensagem indicam **onde** o erro ocorreu, já `error: expected ‘;’ before ‘return’` é a mensagem sobre **o que aconteceu de errado**. Cada mensagem começa com um desses três **rótulos**:

- **`error`**: o programa não compila. É necessário corrigi-lo.
- **`warning`**: o programa compila, mas algo provavelmente está errado. Nunca ignore os avisos.
- **`note`**: uma informação extra para te ajudar a resolver um problema. Não é o problema em si.

#### 4. O que aconteceu: `expected ‘;’ before ‘return’`

Essa é a explicação do erro, uma tradução da mensagem seria: `O ‘;’ é esperado antes do ‘return’`.

#### 5. O trecho do código

```ansi-color
    5 |     printf("Olá, Mundo!\n")
      |                            [01;31m^[m
      |                            [32m;[m
    6 |
    7 |         [32mreturn[m 0;
      |         [32m~~~~~~[m
```

Ao final, temos o trecho do código que gerou o erro. Antes do trecho começar, são colocados alguns espaços (nesse caso quatro) para indicar a qual mensagem o erro se refere. As marcações `5 |`, `6 |` e `7 |` indicam **as linhas no código** em que o erro aconteceu, seguido por seus conteúdos.

Já as linhas que possuem apenas `|`, sem numeração, são anotações sobre o erro que o compilador está passando para nós. O compilador "grifou" o `#!c return` com uma sequência de til (`#!ansi-color [32m~~~~~~[m`) e sinalizou que devemos adicionar um ponto e vírgula ao final do `#!c printf` da seguinte maneira:

```ansi-color
[01;31m^[m
[32m;[m
```

### Esquecer o `include`

Veja a mensagem gerada pelo compilador quando esquecemos de colocar o `#!c #include <stdio.h>` antes de usar a função `#!c printf`:

```c title="Código"
int main(void)
{
    printf("Olá, Mundo!\n");

    return 0;
}
```

```ansi-color title="Saída"
$ gcc -o main main.c
[01mmain.c:[m In function ‘[01mmain[m’:
[01mmain.c:3:5:[m [01;31merror: [mimplicit declaration of function ‘[01mprintf[m’ [[01;31m-Wimplicit-function-declaration[m]
    3 |     [01;31mprintf[m("Olá, Mundo!\n");
      |     [01;31m^~~~~~[m
[01mmain.c:1:1:[m [01;36mnote: [minclude ‘[01m<stdio.h>[m’ or provide a declaration of ‘[01mprintf[m’
  +++ |+[32m#include <stdio.h>[m
    1 | int main(void)
[01mmain.c:3:5:[m [01;35mwarning: [mincompatible implicit declaration of built-in function ‘[01mprintf[m’ [[01;35m-Wbuiltin-declaration-mismatch[m]
    3 |     [01;35mprintf[m("Olá, Mundo!\n");
      |     [01;35m^~~~~~[m
[01mmain.c:3:5:[m [01;36mnote: [minclude ‘[01m<stdio.h>[m’ or provide a declaration of ‘[01mprintf[m’
```

Em saídas com muitas mensagens, é comum que apenas as **primeiras mensagens** apontem para o **erro principal** e as outras mostrem outros erros **gerados** pelo erro principal. Vamos analisar essa mensagem de cima para baixo e identificar o **erro principal** (ausência do `#!c #include`).

#### 1. Onde

A primeira linha junto com `main.c:3:5` indicam que a mensagem se refere à função `main` no arquivo `main.c`, linha 3 e coluna 5.

#### 2. O que aconteceu

Seguido do `error:` vem a mensagem `implicit declaration of function ‘printf’ [-Wimplicit-function-declaration]`. Uma tradução dessa mensagem seria: `declaração implícita da função ‘printf’`, já o conteúdo entre colchetes, `[-Wimplicit-function-declaration]`, indica o nome da opção do GCC que gerou essa mensagem (ele é útil para pesquisar mais sobre o erro em específico na Internet). Essa mensagem está dizendo que a função `printf` foi **implicitamente declarada**, isso quer dizer que quando o compilador encontrou o uso do `printf` na linha 3 ele não sabia que essa função existia, e por isso não sabe como continuar.

!!! nota

    Veremos o que exatamente é uma função "implicitamente declarada" em [Funções](./funcoes.md).

#### 3. Trecho do código

```ansi-color
    3 |     [01;31mprintf[m("Olá, Mundo!\n");
      |     [01;31m^~~~~~[m
```

O compilador mostra a linha com problema e usa `#!ansi-color [01;31m^~~~~~[m` para **apontar exatamente** onde está o erro: a palavra `printf`, que não é conhecida pelo compilador.

#### 4. A solução: `main.c:1:1: note: include ‘<stdio.h>’ or provide a declaration of ‘printf’`

Nessa linha temos duas informações: qual é a solução do problema e onde devemos colocá-la. A solução é incluir o `stdio.h` ou dar uma declaração para a função `printf`. Se nós "declararmos a função `printf`" teremos outro problema, que veremos em [Funções](./funcoes.md), então vamos incluir o `stdio.h`. Logo abaixo temos o seguinte trecho do código:

```ansi-color
  +++ |+[32m#include <stdio.h>[m
    1 | int main(void)
```

O compilador utilizou o `+++ |` para indicar exatamente **o que fazer** e **onde fazer** a alteração, que no caso é incluir a linha `#include <stdio.h>` acima de `int main(void)`.

#### 5. Outras mensagens

O compilador ainda nos informa mais duas mensagens:

```ansi-color
[01mmain.c:3:5:[m [01;35mwarning: [mincompatible implicit declaration of built-in function ‘[01mprintf[m’ [[01;35m-Wbuiltin-declaration-mismatch[m]
    3 |     [01;35mprintf[m("Olá, Mundo!\n");
      |     [01;35m^~~~~~[m
[01mmain.c:3:5:[m [01;36mnote: [minclude ‘[01m<stdio.h>[m’ or provide a declaration of ‘[01mprintf[m’
```

Note que elas apontam para o mesmo lugar do erro principal: linha 3, coluna 5, o `printf`. Isso é um sinal de que ambas são consequências do mesmo problema, a ausência do `#!c #include <stdio.h>`.

Aqui temos um aviso, não um erro. Uma tradução seria: `declaração implícita incompatível da função embutida ‘printf’`.

O compilador GCC já conhece algumas funções da Biblioteca Padrão, como o `printf`, por serem muito usadas. Elas são chamadas de funções embutidas (_built-in functions_), e o GCC sabe qual é a forma correta de usá-las: quais parâmetros recebem e o que retornam. Em resumo, o compilador está dizendo: "você usou uma função que eu conheço, mas do jeito errado, porque não me disse de onde ela vem".

Lembre-se do que vimos em gravidade: um `warning` sozinho não impede a compilação, mas indica que algo provavelmente está errado. Aqui, ele só aparece junto do `error`, mas em outros programas você poderá ter um executável gerado com avisos. Não os ignore!

A última mensagem é igual à que vimos no passo 4: `include ‘<stdio.h>’ or provide a declaration of ‘printf’`. O `note` sempre complementa a mensagem logo acima dele. Como o GCC emitiu dois problemas (o `error` e o `warning`), ele repetiu a mesma dica para cada um, afinal, a solução é a mesma.

Por isso, a saída tem duas notas idênticas: a primeira ajuda com o `error`, a segunda com o `warning`.

Adicione o `#!c #include <stdio.h>` no começo do arquivo e compile novamente. Todas as quatro mensagens desaparecem juntas! Esse é o hábito mais importante ao ler uma saída do compilador:

1. Identifique o erro principal, em geral o primeiro `error`.
2. Corrija apenas ele.
3. Compile de novo e veja o que sobrou.

Muitas vezes, uma única correção elimina diversas mensagens de uma vez.

### Outros erros

Ainda existem muitos erros de compilação, mas para entendê-los são necessários conteúdos que veremos mais para frente. Abaixo vou mostrar códigos que apresentam alguns erros para você evitar; veremos as suas causas mais para frente:

```c title="Escrever código fora de uma função"
#include <stdio.h>

printf("Olá, Mundo!\n");
```

### Conclusão

Ao escrever nossos códigos, vamos nos deparar com as seguintes categorias de erros:

- **Erro de Sintaxe**: quando violamos regras da linguagem, como esquecer de o ponto e vírgula ou do `#!c #include` ao usar uma função.
- **Erro de Tempo de Execução**: quando não está preparado para lidar com situações impossíveis, como dividir por zero, e então recebemos um erro ao executar o programa.
- **Erro de Lógica**: o programa compila e roda sem problemas, mas o resultado final não sai da forma que foi desejada.
- **Erro de Semântica**: ocorre quando o comando é executado, mas o significado do comando está errado para o contexto desejado.

O compilador consegue identificar erros de sintaxe e **alguns** de semântica e tempo de execução, mas não consegue prever erros de lógica, esses ficam por conta do programador. Ao longo do curso veremos ainda mais erros; ao conhecê-los vamos conhecer um pouco mais da linguagem C, assim como nos familiarizar com as saídas do compilador.

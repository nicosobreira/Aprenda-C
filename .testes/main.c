#include <stdbool.h>
#include <stdio.h>

int main(void)
{
    int valor = 22;
    int idades[5] = {60, 18, 22, 34, 22};

    bool achou = false;
    for (int i = 0; i < 5; i++)
    {
        if (idades[i] == valor)
        {
            achou = true;
            break;
        }
    }

    if (achou)
    {
        printf("Sim");
    }
    else
    {
        printf("Não");
    }

    return 0;
}

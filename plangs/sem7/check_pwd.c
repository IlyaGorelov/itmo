/* check-pwd.c */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int check_password(FILE *f, const char *password)
{
    char buffer[10];

    if (fscanf(f, "%9s", buffer) != 1)
        return 0;

    int next = fgetc(f);
    while ((next = fgetc(f)) != EOF)
    {
        if (next != ' ' && next != '\n')
            return 0;
    }

    return strcmp(buffer, password) == 0;
}

int main(int argc, char **argv)
{
    if (check_password(stdin, "password"))
        puts("Access granted.");
    else
        puts("Wrong password.");
}
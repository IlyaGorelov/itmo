#include <stdio.h>
#include <string.h>

void print_file(char *filename);
void print_string(char *s);

int main() {
    char filename[256];

    print_string("Please enter file name: ");

    fgets(filename, sizeof filename, stdin);
    filename[strcspn(filename, "\n")] = '\0';

    print_file(filename);
}
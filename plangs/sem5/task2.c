
/* generic_list.c */

#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>

#define DEFINE_LIST(type)                           \
    struct list_##type                              \
    {                                               \
        type value;                                 \
        struct list_##type *next;                   \
    };

DEFINE_LIST(int)
DEFINE_LIST(double)
DEFINE_LIST(char)

void list_int_push(struct list_int **head, int element)
{
    struct list_int *new_node = malloc(sizeof(struct list_int));

    if (new_node == NULL)
        return;

    new_node->value = element;
    new_node->next = NULL;

    if (*head == NULL)
    {
        *head = new_node;
        return;
    }

    struct list_int *cur = *head;

    while (cur->next != NULL)
        cur = cur->next;

    cur->next = new_node;
}

void list_double_push(struct list_double **head, double element)
{
    struct list_double *new_node = malloc(sizeof(struct list_double));

    if (new_node == NULL)
        return;

    new_node->value = element;
    new_node->next = NULL;

    if (*head == NULL)
    {
        *head = new_node;
        return;
    }

    struct list_double *cur = *head;

    while (cur->next != NULL)
        cur = cur->next;

    cur->next = new_node;
}

void list_char_push(struct list_char **head, char element)
{
    struct list_char *new_node = malloc(sizeof(struct list_char));

    if (new_node == NULL)
        return;

    new_node->value = element;
    new_node->next = NULL;

    if (*head == NULL)
    {
        *head = new_node;
        return;
    }

    struct list_char *cur = *head;

    while (cur->next != NULL)
        cur = cur->next;

    cur->next = new_node;
}


void list_int_print(struct list_int *head)
{
    struct list_int *cur = head;

    while (cur != NULL)
    {
        printf("%d ", cur->value);
        cur = cur->next;
    }

    printf("\n");
}

void list_double_print(struct list_double *head)
{
    struct list_double *cur = head;

    while (cur != NULL)
    {
        printf("%f ", cur->value);
        cur = cur->next;
    }

    printf("\n");
}

void list_char_print(struct list_char *head)
{
    struct list_char *cur = head;

    while (cur != NULL)
    {
        printf("%c ", cur->value);
        cur = cur->next;
    }

    printf("\n");
}

#define list_push(head, x) \
    _Generic((x), \
        int: list_int_push, \
        double: list_double_push, \
        char: list_char_push \
    )(head, x)

#define list_print(head) \
    _Generic((head), \
        struct list_int *: list_int_print, \
        struct list_double *: list_double_print, \
        struct list_char *: list_char_print \
    )(head)

int main()
{
    struct list_int *ints = NULL;
    struct list_double *doubles = NULL;
    struct list_char *chars = NULL;

    list_push(&ints, 10);
    list_push(&ints, 20);
    list_push(&ints, 30);

    list_push(&doubles, 1.5);
    list_push(&doubles, 2.5);

    list_push(&chars, (char)'A');
    list_push(&chars, (char)'B');
    list_push(&chars, (char)'C');
    list_push(&chars, (char)'D');

    printf("Integer list: ");
    list_print(ints);

    printf("Double list: ");
    list_print(doubles);

    printf("Character list: ");
    list_print(chars);

    return 0;
}

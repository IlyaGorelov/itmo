#include "vector.h"

#include <inttypes.h>
#include <stdlib.h>

struct Vector
{
    int64_t *array;
    size_t count;
    size_t capacity;
};

Vector *vector_create(size_t capacity)
{
    Vector *vector = malloc(sizeof(Vector));

    vector->array = malloc(sizeof(int64_t) * capacity);
    vector->count = 0;
    vector->capacity = capacity;

    return vector;
}

void vector_free(Vector *vector)
{
    free(vector->array);
    free(vector);
}

size_t vector_count(const Vector *vector)
{
    return vector->count;
}

size_t vector_capacity(const Vector *vector)
{
    return vector->capacity;
}

int64_t vector_get(const Vector *vector, size_t index)
{
    return vector->array[index];
}

void vector_set(Vector *vector, size_t index, int64_t value)
{
    vector->array[index] = value;
}

void vector_resize(Vector *vector, size_t new_capacity)
{
    int64_t *new_array = realloc(
        vector->array,
        sizeof(int64_t) * new_capacity);

    vector->array = new_array;
    vector->capacity = new_capacity;
}

void vector_push(Vector *vector, int64_t value)
{
    if (vector->count == vector->capacity)
    {
        size_t new_capacity = vector->capacity * 2;

        vector_resize(vector, new_capacity);
    }

    vector->array[vector->count++] = value;
}

void vector_append(Vector *dest, Vector *src)
{
    size_t required = dest->count + src->count;

    if (required > dest->capacity)
    {
        size_t new_capacity = dest->capacity*2;
        while (new_capacity<required)
        {
            new_capacity *=2;
        }

        vector_resize(dest, new_capacity);
    }

    for (size_t i = 0; i < src->count; i++)
    {
        dest->array[dest->count++] = src->array[i];
    }
}

void vector_shrink(Vector* vector) {
    vector_resize(vector, vector->count);
}

void vector_print(const Vector* vector, FILE* stream) {
    for (size_t i = 0; i < vector->count; i++) {
        fprintf(stream, "%" PRId64 " ", vector_get(vector, i));
    }

    fprintf(stream, "\n");
}
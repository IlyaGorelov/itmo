#ifndef VECTOR_H
#define VECTOR_H

#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

typedef struct Vector Vector;

Vector *vector_create(size_t capacity);
void vector_free(Vector *vector);

size_t vector_count(const Vector *vector);
size_t vector_capacity(const Vector *vector);

int64_t vector_get(const Vector *vector, size_t index);
void vector_set(Vector *vector, size_t index, int64_t value);

void vector_push(Vector *vector, int64_t value);
void vector_append(Vector *dest, Vector *src);
void vector_resize(Vector *vector, size_t new_capacity);
void vector_shrink(Vector *vector);

void vector_print(const Vector *vector, FILE *stream);

#endif
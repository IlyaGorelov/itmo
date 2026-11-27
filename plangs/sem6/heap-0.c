/* bad.c */
#include "vector.h"

int main()
{
  Vector *vector = vector_create(5);

  for (int64_t i = 0; i <= 11; i++)
  {
    vector_push(vector, i * i);
  }

  vector_print(vector, stdout);

  vector_free(vector);

  return 0;
}

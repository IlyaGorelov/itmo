%include "lib.inc"

section .text

global _start
_start:
    mov rdi, 0xABD34
    call print_hex
    call exit
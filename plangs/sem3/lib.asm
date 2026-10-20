global print_hex
global exit

section .data
codes:
    db      '0123456789ABCDEF'

section .text

print_hex:
    mov rdx, 1
    mov rax, 1
    mov  rcx, 64
    .loop:
        push rdi
        sub  rcx, 4
        ; cl is a register, smallest part of rcx

        sar  rdi, cl
        and  rdi, 0xf

        lea  rsi, [codes + rdi]

        mov  rdi, rax
        ; syscall leaves rcx and r11 changed
        push rcx
        syscall
        pop  rcx

        pop rdi
        ; test can be used for the fastest 'is it a zero?' check
        ; see docs for 'test' command
        test rcx, rcx
        jnz .loop
    ret

exit:
    mov  rax, 60
    xor  rdi, rdi
    syscall

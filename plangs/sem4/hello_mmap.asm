global print_file


%define O_RDONLY 0 
%define PROT_READ 0x1
%define MAP_PRIVATE 0x2
%define SYS_WRITE 1
%define SYS_OPEN 2
%define SYS_CLOSE 3
%define SYS_FSTAT 5
%define SYS_MMAP 9
%define SYS_MUNMAP 11
%define FD_STDOUT 1
%define PAGE_SIZE 4096
%define STRUCT_STAT_SIZE 144
%define ST_SIZE_OFFSET 48

section .data
    ; This is the file name. You are free to change it.
    fname: db 'hello.txt', 0

section .text

exit:
    mov  rax, 60
    xor  rdi, rdi
    syscall

; rdi holds a string pointer
print_string:
    push rdi
    call string_length
    pop  rsi
    mov  rdx, rax 
    mov  rax, SYS_WRITE
    mov  rdi, FD_STDOUT
    syscall
    ret

string_length:
    xor  rax, rax
.loop:
    cmp  byte [rdi+rax], 0
    je   .end 
    inc  rax
    jmp .loop 
.end:
    ret

; rdi holds a string pointer
; rsi holds a substring length
print_substring:
    mov  rdx, rsi 
    mov  rsi, rdi
    mov  rax, SYS_WRITE
    mov  rdi, FD_STDOUT
    syscall
    ret

; rdi stores pointer to file name
print_file:
    push r12
    push r13
    push r14

    mov  rax, SYS_OPEN
    mov  rsi, O_RDONLY    ; Open file read only
    mov  rdx, 0 	  ; We are not creating a file
                          ; so this argument has no meaning
    syscall

    mov r12, rax ; fd in r12

    sub rsp, STRUCT_STAT_SIZE

    mov rax, SYS_FSTAT
    mov rdi, r12
    mov rsi, rsp
    syscall

    mov r13, [rsp+ST_SIZE_OFFSET] ; file size in r13
    add rsp, STRUCT_STAT_SIZE

    mov r8, r12 ; descriptor
    mov rax, SYS_MMAP
    mov rdi, 0
    mov rsi, r13
    mov rdx, PROT_READ
    mov r10, MAP_PRIVATE
    mov r9, 0
    syscall

    mov r14, rax ; mapping start in r14

    mov rdi, rax
    mov rsi, r13
    call print_substring

    mov rax, SYS_MUNMAP
    mov rdi, r14
    mov rsi, r13
    syscall

    mov rax, SYS_CLOSE
    mov rdi, r12
    syscall

    pop r14
    pop r13
    pop r12

    ret
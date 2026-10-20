%macro pushn 2-*
    %rep %0
        push %1
        %rotate 1
    %endrep
%endmacro

%macro popn 2-*
    %rep %0
        %rotate -1
        pop %1
    %endrep
%endmacro


pushn rcx, rax, rdx, rbp
popn rcx, rax, rdx, rbp
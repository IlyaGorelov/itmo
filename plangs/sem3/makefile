COMPILE=nasm -f elf64
LINK=ld -o

all:task3

.PHONY: clean, all
clean:
	rm *.o

task3: task2.o lib.o
	$(LINK) $@ $^

%.o: %.asm
	$(COMPILE) $<

task2.asm: lib.inc
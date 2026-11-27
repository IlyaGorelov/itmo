#define pi_rounded -3

#define print_var(x) printf(#x " is %d", x )

int main(){
    int64_t y = 42;

    print_var(y);
    print_var(100);
    print_var(pi_rounded);

    return 0;
}
#include <stdio.h>

int main() {
    float held = 0, attended = 0;
    int cutoff, choice = 0;

    do {
        printf("Enter cutoff percentage: ");
        if (scanf("%d", &cutoff) != 1) return 1;
    } while (cutoff < 1 || cutoff > 99);

    while (choice != 4) {
        printf("\n1.Present 2.Absent 3.Status 4.Exit: ");
        if (scanf("%d", &choice) != 1) break;

        if (choice == 1 || choice == 2) {
            int type;
            float w = 0;

            printf("1.Tutorial 2.Lecture 3.Lab: ");
            if (scanf("%d", &type) != 1) break;

            if (type == 1) {
                w = 0.5;
            } else if (type == 2) {
                w = 1;
            } else if (type == 3) {
                w = 2;
            } else {
                printf("Invalid type\n");
            }

            held = held + w;
            if (choice == 1) {
                attended = attended + w;
            }
            printf("held=%.1f attended=%.1f\n", held, attended);

        } else if (choice == 3) {
            if (held == 0) {
                printf("No classes yet\n");
            } else {
                printf("Attendance: %.2f%%\n", 100 * attended / held);

                float diff = 100 * attended - cutoff * held;

                if (diff >= 0) {
                    printf("You can skip (any one type):\n");
                    printf("Tutorials: %d\n", (int)(diff / (cutoff * 0.5)));
                    printf("Lectures: %d\n", (int)(diff / cutoff));
                    printf("Labs: %d\n", (int)(diff / (cutoff * 2)));
                } else {
                    float x = -diff / (100 - cutoff);
                    int lec = (int)x;
                    if (lec < x) lec++;
                    printf("Attend %d more lectures in a row\n", lec);
                }
            }
        } else if (choice != 4) {
            printf("Invalid choice\n");
        }
    }
    return 0;
}
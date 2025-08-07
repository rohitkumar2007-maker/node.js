#include <stdio.h>

int maxPositiveSegmentSumCircular(int arr[], int n) {
    int maxSum = 0;

    for (int i = 0; i < n; i++) {
        int currentSum = 0;
        int count = 0;

        while (count < n) {
            int val = arr[(i + count) % n];
            if (val < 0) break; // stop at negative
            currentSum += val;
            count++;
        }

        if (currentSum > maxSum) {
            maxSum = currentSum;
        }
    }

    return maxSum;
}

int main() {
    int arr[] = {4, -2, 3, -1, 5, -3, 2};
    int n = sizeof(arr) / sizeof(arr[0]);

    int result = maxPositiveSegmentSumCircular(arr, n);
    printf("Maximum positive segment sum: %d\n", result);

    return 0;
}
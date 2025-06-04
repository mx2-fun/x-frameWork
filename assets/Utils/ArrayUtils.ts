export class ArrayUtils {

    public static NumberSum(arr: number[]): number {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];
        }
        return sum;
    }

    public static Merged<T>(arr1: T[], arr2: T[]): T[] {
        let mergedArray: T[] = [];
        for (let i = 0; i < arr1.length; i++) {
            mergedArray.push(arr1[i]);
        }
        for (let i = 0; i < arr2.length; i++) {
            mergedArray.push(arr2[i]);
        }
        return mergedArray;
    }

    public static Clone<T>(arr: T[]): any[] {
        let clonedArray: T[] = [];
        for (let i = 0; i < arr.length; i++) {
            clonedArray.push(arr[i]);
        }
        return clonedArray;
    }
}
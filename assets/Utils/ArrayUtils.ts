import { _decorator } from "cc";
const { ccclass, property } = _decorator;

@ccclass('ArrayUtils')
export class ArrayUtils {

    public static NumberSum(arr: number[]): number {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];
        }
        return sum;
    }

    public static Merged(arr1: any[], arr2: any[]): any[] {
        let mergedArray = [];
        for (let i = 0; i < arr1.length; i++) {
            mergedArray.push(arr1[i]);
        }
        for (let i = 0; i < arr2.length; i++) {
            mergedArray.push(arr2[i]);
        }
        return mergedArray;
    }

    public static Clone(arr: any[]): any[] {
        let clonedArray = [];
        for (let i = 0; i < arr.length; i++) {
            clonedArray.push(arr[i]);
        }
        return clonedArray;
    }
}
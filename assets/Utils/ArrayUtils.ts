export class ArrayUtils {

    /**
     * 计算数组中所有数字的和
     * @param arr 
     * @returns 
     */
    public static NumberSum(arr: number[]): number {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];
        }
        return sum;
    }

    /**
     * 合并数组
     * @param arr1 
     * @param arr2 
     * @returns 
     */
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

    /**
     * 拷贝数组，返回一个新数组
     * @param arr 
     * @returns 
     */
    public static Copy<T>(arr: T[]): T[] {
        let clonedArray: T[] = [];
        for (let i = 0; i < arr.length; i++) {
            clonedArray.push(arr[i]);
        }
        return clonedArray;
    }

    /**
     * 快速移除数组中的指定元素(会导致顺序改变)
     * @param arr 
     * @param item 
     * @returns 
     */
    public static FastRemove<T>(arr: T[], item: T): boolean {
        const index = arr.indexOf(item);
        if (index > -1) {
            arr[index] = arr[arr.length - 1];
            arr.pop();
            return true;
        }
        return false;
    }

    /**
     * 快速移除数组中的指定索引元素(会导致顺序改变)
     * @param arr 
     * @param index 
     * @returns 
     */
    public static FastRemoveAt<T>(arr: T[], index: number): boolean {
        if (index >= 0 && index < arr.length) {
            arr[index] = arr[arr.length - 1];
            arr.pop();
            return true;
        }
        return false;
    }

    /**
     * 快速移除数组中的多个元素(会导致顺序改变)
     * @param arr 
     * @param removals 
     * @returns 
     */
    public static FastRemoveArray<T>(arr: T[], removals: T[]): boolean {
        let modified = false;
        for (let i = 0; i < removals.length; i++) {
            const item = removals[i];
            ArrayUtils.FastRemove(arr, item);
        }
        return modified;
    }
    
    /**
     * 填充数组
     * @param arr 
     * @param value 
     */
    public static FillArray<T>(arr: T[], value: T[]): void {
        for (let i = 0; i < value.length; i++) {
            arr.push(value[i]);
        }
    }
}
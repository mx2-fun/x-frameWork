import { _decorator } from "cc";
const { ccclass, property } = _decorator;

@ccclass('BitwiseUtils')
export class BitwiseUtils {
    /**
     * 检查是否包含目标状态（任意位匹配）
     * @param state 当前状态值
     * @param mask 要检查的位掩码
     */
    public static has(state: number, mask: number): boolean {
        return (state & mask) !== 0;
    }

    /**
     * 添加状态（不影响其他位）
     * @param state 当前状态值 
     * @param mask 要添加的位掩码
     */
    public static add(state: number, mask: number): number {
        return state | mask;
    }

    /**
     * 移除状态（不影响其他位）
     * @param state 当前状态值
     * @param mask 要移除的位掩码
     */
    public static remove(state: number, mask: number): number {
        return state & ~mask;
    }

    /**
     * 强制设置为新状态（覆盖所有位）
     * @param mask 新的完整状态值
     */
    public static set(mask: number): number {
        return mask;
    }

    /**
     * 清空所有状态
     */
    public static clear(): number {
        return 0;
    }

    /**
     * 切换指定位状态（异或操作）
     * @param state 当前状态值
     * @param mask 要切换的位掩码
     */
    public static toggle(state: number, mask: number): number {
        return state ^ mask;
    }
}
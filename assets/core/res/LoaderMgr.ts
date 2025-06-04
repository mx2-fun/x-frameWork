// import { Asset, SpriteFrame, Texture2D, assetManager, gfx, js } from "cc";
// import { Log } from "../log/LogMgr";

// export interface ILoader {
//     uuid: string;
//     asset: Asset;
//     url: string;
//     refCount: number;
// }

// /**
//  * 资源加载管理器
//  * 功能：
//  * 1.追踪资源
//  * 2.释放资源
//  * 3.分析内存
//  */
// export class LoaderMgr {

//     //追踪资源列表
//     private m_trackLoaders: Map<string, ILoader> = new Map<string, ILoader>();

//     /**
//      * 追踪资源
//      * @param asset 资源 
//      */
//     public track(asset: Asset): void {
//         const uuid = asset.uuid;
//         asset.addRef();

//         if (this.m_trackLoaders.has(asset.uuid)) {
//             let loaderInfo = this.m_trackLoaders.get(asset.uuid);
//             if(!loaderInfo) return;
//             loaderInfo.refCount = loaderInfo.asset.refCount;
//             Log.log(`Track assetName:${asset.name},type:${js.getClassName(asset)},uuid:${asset.uuid},refCount:${loaderInfo.refCount}`);
//         } else {
//             let loader: ILoader = {
//                 uuid: asset.uuid,
//                 asset: asset,
//                 url: asset.nativeUrl,
//                 refCount: asset.refCount,
//             };
//             this.m_trackLoaders.set(asset.uuid, loader);
//             Log.log(`Track assetName:${asset.name},type:${js.getClassName(asset)},uuid:${asset.uuid},refCount:${loader.refCount}`);
//         }

//         // 依赖资源
//         // let allDeps = assetManager.dependUtil.getDeps(asset.uuid);
//         // allDeps.forEach((uuid) => {
//         //     let asset = assetManager.assets.get(uuid);
//         //     if (asset) {
//         //         Log.log(`Asset Deps:${asset.name},type:${js.getClassName(asset)},uuid:${asset.uuid},refCount:${asset.refCount}`); // 资源引用计数
//         //     }
//         // });
//     }

//     /**
//      * 尝试释放资源(未记录的资源不释放)
//      * @param uuid 
//      * @returns 
//      */
//     public tryFree(uuid: string): boolean {
//         if (this.m_trackLoaders.has(uuid)) {

//             let loaderInfo = this.m_trackLoaders.get(uuid);
//             if(!loaderInfo) return false;

//             loaderInfo.asset.decRef();
//             loaderInfo.refCount = loaderInfo.asset.refCount;

//             let asset = assetManager.assets.get(uuid);
//             Log.log(`TryRelease assetName:${asset.name},type:${js.getClassName(asset)},uuid:${asset.uuid}, refCount:${loaderInfo.refCount}`);
            
//             // 依赖资源
//             // let allDeps = assetManager.dependUtil.getDeps(uuid);
//             // allDeps.forEach((uuid) => {
//             //     let asset = assetManager.assets.get(uuid);
//             //     if (asset) {
//             //         Log.log(`Asset Deps:${asset.name},type:${js.getClassName(asset)},uuid:${asset.uuid},refCount:${asset.refCount}`); // 资源引用计数
//             //     }
//             // });
//             return true;
//         }
//         return false;
//     }

//     /**
//      * 释放(静态用)资源
//      * 动态资源替换的时候，静态资源如果不进行释放，会导致内存泄漏。
//      * 例如：图片SpriteFrame替换了原有的预制体SpriteFrame,原有的预制体SpriteFrame不进行释放，就会一直存在引用
//      * @param asset 
//      */
//     public forceFree(asset: Asset): void {
//         if (asset) {
//             asset.decRef();
//             Log.log(`FreeStaticAsset assetName:${asset.name},type:${js.getClassName(asset)},uuid:${asset.uuid}`);
//         }
//     }

//     /**
//     * 分析内存
//     * @param threshold 阀值，显示>=该值的资源（MB）
//     * @param dir 文件夹
//     */
//     public AnalysisMemory(threshold: number = 0, dir: string = ""): void {
//         let assets: Array<{
//             uuidOrPath: string; // 路径
//             memory: number; // 内存（压缩后）
//             size: number; // 大小（压缩前）
//             format: number; // 格式
//         }> = [];

//         // 遍历已加载资源
//         let map = assetManager.assets["map"];
//         for (let uuid in map) {
//             let asset = map[uuid];
//             // 使用 Texture2D，ImageAsset 在微信端会被清理
//             if (asset instanceof Texture2D) {
//                 // 通过 uuid 获取图片路径
//                 let image = asset.image;
//                 let url = assetManager.utils.getUrlWithUuid(image.uuid);
//                 let lastIndex = url.indexOf("/import"); // 截取 /import 前
//                 let index = url.lastIndexOf("/", lastIndex - 1) + 1; // / 后
//                 let bundle_name = url.substring(index, lastIndex); // 组成bundle包名
//                 let bundle = assetManager.getBundle(bundle_name);
//                 let uuidOrPath = image.uuid;
//                 if (bundle) {
//                     uuidOrPath = bundle.getAssetInfo(uuidOrPath)["path"];
//                 } else {
//                     // PC端不在包内的的资源 会在 general 下
//                     if (bundle_name != "general") {
//                         Log.log(`bundle: ${bundle_name}不存在, ${uuidOrPath}`);
//                     }
//                 }
//                 uuidOrPath = `${bundle_name}/${uuidOrPath}`;
//                 // 获取 texture 大小
//                 let gfxTexture = asset.getGFXTexture();
//                 let memory = gfxTexture.size / 1024 / 1024; // 内存 (MB)
//                 let format = gfxTexture.format; // 格式
//                 let size = memory; // 大小 (MB)
//                 // 未压缩 .png
//                 if (format == gfx.Format.RGBA8) {
//                     size = memory;
//                 }
//                 // 压缩 .astc
//                 else if (format == gfx.Format.ASTC_RGBA_4X4) {
//                     size = memory * 4;
//                 }
//                 // 其他格式
//                 else {
//                     size = memory;
//                     Log.log(`未收录的图片格式: ${uuidOrPath}, ${format}`);
//                 }
//                 assets.push({ uuidOrPath: uuidOrPath, memory: memory, size: size, format: format });
//             }
//         }

//         // 排序 内存高到低
//         assets.sort((a, b) => b.memory - a.memory);

//         let log_memory: number = 0;
//         let log_text = "";
//         for (let asset of assets) {
//             // 未超过阀值
//             if (asset.memory < threshold) {
//                 continue;
//             }
//             // 不是目标文件夹
//             if (dir.length > 0 && !asset.uuidOrPath.startsWith(dir)) {
//                 continue;
//             }

//             // 累计内存
//             log_memory += asset.memory;
//             let memory = Math.round(asset.memory * 1000) / 1000; // 舍五进一，保留三位
//             let size = Math.round(asset.size * 1000) / 1000; // 舍五进一，保留三位
//             log_text += `\n内存大小:${memory}MB 实际大小:${size}MB 格式:${asset.format} 路径:${asset.uuidOrPath}`;
//         }

//         log_memory = Math.round(log_memory * 1000) / 1000; // 舍五进一，保留三位

//         Log.log(`分析内存: 总记:${log_memory}MB 阀值:${threshold}MB`, log_text);
//     }

//     public tick(dt: number): void {

//     }
// }
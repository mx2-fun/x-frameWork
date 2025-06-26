import { _decorator, Asset, AssetManager, assetManager, Component, gfx, instantiate, Node, Prefab, Sprite, SpriteAtlas, SpriteFrame, Texture2D } from 'cc';
import { Singleton } from '../base/Singleton';
import { Log } from '../log/Log';
import { ResTracker } from './ResTracker';
import { IResourceLoader } from './IResourceLoader';
const { ccclass, property } = _decorator;

/**
 * cc资源管理器
 * 功能：
 * 1. 加载资源
 * 2. 加载UI
 * 3. 资源管理
 */
@ccclass('ResMgr')
export class ResMgr extends Singleton implements IResourceLoader {

    /**
     * 资源加载
     * @param abName AB包名称 
     * @param resPath  资源路径
     * @param onComplete 资源加载完成回调
     * @returns 
     */
    public async loadRes<T extends Asset>(abName: string, resPath: string, onComplete?: (asset: T) => void, target?: any): Promise<T> {
        try {
            //获取AB包
            let bundle = assetManager.getBundle(abName);
            if (!bundle) {
                bundle = await new Promise<AssetManager.Bundle>((resolve, reject) => {
                    assetManager.loadBundle(abName, (err, bundle) => {
                        err ? reject(err) : resolve(bundle!);
                    });
                });
            }

            //加载资源
            const asset = await new Promise<T>((resolve, reject) => {
                bundle.load<T>(resPath, (err, asset) => {
                    err ? reject(err) : resolve(asset!);
                });
            });
            onComplete?.apply(target, [asset]);
            return asset;
        } catch (error) {
            Log.error("ResMgr loadRes error: ", error);
            throw error;
        }
    }

    /**
     * 加载UI预制体(并实例化)
     * @param uiPath UI预制体路径
     * @param abName AB包名称
     * @param onComplete UI生成回调
     * @returns 
     */
    public async loadUI(uiPath: string, abName: string = "Res", onComplete?: (node: Node) => void, target?: any): Promise<Node> {
        try {
            //加载UI预制体
            const uiAsset = await this.loadRes<Prefab>(abName, uiPath);
            let ui = instantiate(uiAsset);

            //资源追踪管理
            let resTracker = ui.addComponent(ResTracker);
            resTracker.init(ui.uuid);
            resTracker.track(uiAsset);

            onComplete?.apply(target, [ui]);
            return ui;
        } catch (error) {
            Log.error("ResMgr loadUI error: ", error);
            throw error;
        }
    }

    /**
     * 加载精灵帧
     * @param atlas 图集名字 
     * @param iconName  精灵帧名字
     * @param onComplete  精灵帧加载完成回调
     * @param ABName  AB包名称
     * @returns 
     */
    public async loadSpriteFrame(atlas: string, iconName: string, onComplete?: (sprite: SpriteFrame, atlas: SpriteAtlas) => void, ABName: string = "Res", target?: any) {
        try {
            //加载精灵图集
            let atlasAsset = await this.loadRes<SpriteAtlas>(ABName, atlas);

            //获取精灵帧
            const spriteAtlas = atlasAsset as SpriteAtlas;
            let spriteFrame = spriteAtlas.getSpriteFrame(iconName);

            if (!spriteFrame) return;
            if (onComplete) onComplete.apply(target, [spriteFrame, spriteAtlas]);
        } catch (error) {
            Log.error("ResMgr loadSpriteFrame error: ", error);
            return;
        }
    }

    /**
     * 加载所有配置文件
     * @param abName AB包名称
     * @param dirPath 配置文件目录路径
     * @param onComplete 配置文件加载完成回调
     * @returns 
     */
    public async loadAllConfigs(abName: string, dirPath: string, onComplete?: (asset: Asset) => void, target?: any): Promise<Asset[]> {
        try {
            let bundle = assetManager.getBundle(abName);
            if (!bundle) {
                bundle = await new Promise<AssetManager.Bundle>((resolve, reject) => {
                    assetManager.loadBundle(abName, (err, bundle) => {
                        err ? reject(err) : resolve(bundle!);
                    });
                });
            }

            let cfgs = await new Promise<Asset[]>((resolve, reject) => {
                bundle.loadDir(dirPath, (err, assets) => {
                    err ? reject(err) : resolve(assets);
                });
            });

            onComplete?.apply(target, [cfgs]);
            return cfgs;
        } catch (error) {
            Log.error("ResMgr loadAllConfigs error: ", error);
            throw error;
        }
    }
}



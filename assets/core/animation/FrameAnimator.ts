import { _decorator, CCBoolean, ccenum, CCFloat, CCString, Component, Enum, JsonAsset, Node, Sprite, SpriteAtlas, SpriteFrame } from 'cc';
import { EDITOR } from 'cc/env';
import { Log } from 'db://x-framework/core/log/Log';
const { ccclass, property, executeInEditMode, disallowMultiple } = _decorator;

enum Role {
    None = 0,
    Archer = 101,
    Sword = 201,
    Cavalier = 301
}
Enum(Role);

enum Animation {
    idle = "idle",
    move = "move",
    attack = "attack",
    dead = "dead"
}

@ccclass('AnimationInfo')
export class AnimationInfo {
    @property({ serializable: true })
    private _animName: string = "";
    @property({ serializable: true })
    private _playSpeed: number = 30;
    @property({ serializable: true })
    private _loop: boolean = false;

    @property({ displayName: "动画名称", type: CCString, tooltip: "动画名称" })
    public get animName(): string {
        return this._animName;
    }
    public set animName(value: string) {
        if (this._animName === value) {
            return;
        }
        this._animName = value;
    }

    @property({ displayName: "播放速度", type: CCFloat, tooltip: "播放速度,单位:帧/秒" })
    public get playSpeed(): number {
        return this._playSpeed;
    }
    public set playSpeed(value: number) {
        if (this._playSpeed === value) {
            return;
        }
        this._playSpeed = value;
    }

    @property({ displayName: "循环播放", type: CCBoolean, tooltip: "是否循环播放" })
    public get loop(): boolean {
        return this._loop;
    }
    public set loop(value: boolean) {
        if (this._loop === value) {
            return;
        }
        this._loop = value;
    }

    private _frames: SpriteFrame[] = [];
    public get frames(): SpriteFrame[] {
        return this._frames;
    }
    public set frames(value: SpriteFrame[]) {
        if (this._frames === value) {
            return;
        }
        this._frames = value;
    }

    private _onFinish: (() => void) | null = null;
    public get onComplete(): (() => void) | null {
        return this._onFinish;
    }
    public set onComplete(value: (() => void) | null) {
        if (this._onFinish === value) {
            return;
        }
        this._onFinish = value;
    }
}

@ccclass('FrameAnimator')
@executeInEditMode
@disallowMultiple(true)
export class FrameAnimator extends Component {
    @property({ serializable: true })
    private _spriteAtals: SpriteAtlas[] = [];
    @property({ serializable: true })
    private _animations: AnimationInfo[] = [];
    @property({ serializable: true })
    private _defaultAnim: string = "";
    @property({ serializable: true })
    private _playContainer: Node | null = null;
    @property({ serializable: true })
    private _preview: boolean = false;
    @property({ serializable: true })
    private _previewAnim: string = "";
    @property({ serializable: true })
    private _previewSpeed: number = 30;
    @property({ serializable: true })
    private _asset: JsonAsset = null;
    @property({ serializable: true })
    private _role: Role = Role.None; // 角色类型
    @property({ serializable: true })
    private _btn_load: boolean = false;

    @property({
        displayName: "动画图集",
        group: { name: "资源", id: "0", displayOrder: 0 },
        type: [SpriteAtlas],
        tooltip: "动画所在图集"
    })
    public get spriteAtlas(): SpriteAtlas[] {
        return this._spriteAtals;
    }
    public set spriteAtlas(value: SpriteAtlas[]) {
        if (this._spriteAtals === value) {
            return;
        }
        this._spriteAtals = value;
    }

    @property({
        displayName: "动画信息",
        group: { name: "资源", id: "0", displayOrder: 1 },
        type: [AnimationInfo],
        tooltip: "动画信息"
    })
    public get animations(): AnimationInfo[] {
        return this._animations;
    }
    public set animations(value: AnimationInfo[]) {
        if (this._animations === value) {
            return;
        }
        this._animations = value;
    }

    @property({
        displayName: "默认动画名称",
        group: { name: "设置", id: "0", displayOrder: 0 },
        type: CCString,
        tooltip: "默认动画名称"
    })
    public get defaultAnim(): string {
        return this._defaultAnim;
    }
    public set defaultAnim(value: string) {
        if (this._defaultAnim === value) {
            return;
        }
        this._defaultAnim = value;
    }

    @property({
        displayName: "动画容器",
        group: { name: "设置", id: "0", displayOrder: 1 },
        type: Node,
        tooltip: "播放动画的容器节点"
    })
    public get playContainer(): Node | null {
        return this._playContainer;
    }
    public set playContainer(value: Node | null) {
        if (this._playContainer === value) {
            return;
        }
        this._playContainer = value;
    }

    @property({
        displayName: "预览",
        group: { name: "预览", id: "0", displayOrder: 0 },
        type: Boolean,
        tooltip: "预览动画"
    })
    public get preview(): boolean {
        return this._preview;
    }
    public set preview(value: boolean) {
        if (this._preview === value) {
            return;
        }
        this._preview = value;
    }

    @property({
        displayName: "动画表资源",
        group: { name: "预览", id: "0", displayOrder: 1 },
        type: JsonAsset,
        tooltip: "动画表资源",
        visible() {
            return this.preview && EDITOR;
        },
    })
    public get asset(): JsonAsset {
        return this._asset;
    }
    public set asset(value: JsonAsset) {
        if (this._asset === value) {
            return;
        }
        this._asset = value;
    }

    @property({
        displayName: "角色类型",
        group: { name: "预览", id: "0", displayOrder: 2 },
        type: Role,
        tooltip: "动画角色",
        visible() {
            return this.preview && EDITOR;
        },
    })
    public get role(): Role {
        return this._role;
    }
    public set role(value: Role) {
        if (this._role === value) {
            return;
        }
        this._role = value;
    }

    @property({
        displayName: "读取",
        group: { name: "预览", id: "0", displayOrder: 5 },
        type: CCBoolean,
        tooltip: "读取",
        visible() {
            return this.preview && EDITOR && this._asset && this._role != Role.None;
        },
    })
    public get btn_load(): boolean {
        return this._btn_load;
    }
    public set btn_load(value: boolean) {
        if (this._btn_load === value) {
            return;
        }
        if (value) {
            if (EDITOR && this._asset) {
                const str = JSON.stringify(this._asset);
                if (!str) Log.log(`表数据解析失败`);
                const data = JSON.parse(str).json;
                if (!data || !Array.isArray(data)) {
                    Log.log(`表数据格式错误`);
                    return;
                }
                Log.log(`表数据解析完成`);
                if (data) {
                    this.animations = [];
                    const animData = data.find((cfgData: any) => cfgData.id === this.role);
                    if (!animData) return; // 只加载当前角色的动画
                    for (const anim of animData.anim) {
                        const animationInfo = new AnimationInfo();
                        animationInfo.animName = anim.name;
                        animationInfo.playSpeed = anim.speed || 30; // 默认播放速度为30
                        animationInfo.loop = anim.loop || false; // 默认不循环
                        this.animations.push(animationInfo);
                    }
                }
                this.init();
                Log.log(`读取【${Role[this.role]}】角色动画数据完成`);
            }
        }
    }

    @property({
        displayName: "预览动画名称",
        group: { name: "预览", id: "0", displayOrder: 3 },
        type: CCString,
        tooltip: "预览动画名称(找不到为空的话播放默认动画)",
        visible() {
            return this.preview;
        }
    })
    public get previewAnim(): string {
        return this._previewAnim;
    }
    public set previewAnim(value: string) {
        if (this._previewAnim === value) {
            return;
        }
        this._previewAnim = value;
        this.play({ name: this.previewAnim, speed: this.previewSpeed, loop: true });
    }

    @property({
        displayName: "预览动画速度",
        group: { name: "预览", id: "0", displayOrder: 4 },
        type: CCFloat,
        tooltip: "预览动画播放速度",
        visible() {
            return this.preview;
        },
    })
    public get previewSpeed(): number {
        return this._previewSpeed;
    }
    public set previewSpeed(value: number) {
        if (this._previewSpeed === value) {
            return;
        }
        this._previewSpeed = value;
        this.play({ name: this.previewAnim, speed: this.previewSpeed, loop: true });
    }

    private _container: Sprite | null = null;
    private _animDic: Map<string, AnimationInfo> = new Map();
    private _curAnim: AnimationInfo | null = null;
    private _curIndex: number = 0;
    private _curPlaySpd: number = 30;
    private _frameInterval: number = 0;
    private _loop: boolean = false;

    private _timer: number = 0;
    private _finish: boolean = false;
    private _onComplete: (() => void) | null = null;

    public init(args?: {
        atlas?: SpriteAtlas[],
        animations?: AnimationInfo[],
        defaultAnim?: string,
        playContainer?: Node
    }) {
        if (args) {
            if (args.atlas) this.spriteAtlas = args.atlas;
            if (args.animations) this.animations = args.animations;
            if (args.defaultAnim) this.defaultAnim = args.defaultAnim;
            if (args.playContainer) this.playContainer = args.playContainer;
        }
        this._container = this.playContainer ? this.playContainer.getComponent(Sprite) : null;
        this._animDic.clear();

        if (!this.spriteAtlas || this.spriteAtlas.length <= 0) return;

        for (const anim of this.animations) {
            if (this._animDic.has(anim.animName)) continue;
            if (!anim.frames || anim.frames.length === 0) {
                for (const atlas of this.spriteAtlas) {
                    const frames = atlas.getSpriteFrames();
                    if (frames.length <= 0) continue;
                    const animFrames = frames.filter(frame => frame.name.startsWith(anim.animName));
                    anim.frames.push(...animFrames);
                }

                //手动重新排序，根据最后两位数字，格式为00-99
                anim.frames.sort((a, b) => {
                    const aNum = parseInt(a.name.slice(-2));
                    const bNum = parseInt(b.name.slice(-2));
                    return aNum - bNum;
                });
            }
            this._animDic.set(anim.animName, anim);
        }
    }

    public play(option?: { name?: string, onComplete?: () => void, loop?: boolean, speed?: number }) {
        let animName = option?.name ? option.name : this.defaultAnim;
        const anim = this._animDic.get(animName);
        if (!anim) {
            Log.warn(`Animation ${animName} not found.`);
            return;
        }

        this._finish = false;
        this._curPlaySpd = option?.speed ? option.speed : anim.playSpeed;
        this._frameInterval = 1 / this._curPlaySpd;
        this._curAnim = anim;
        this._curIndex = 0;
        this._loop = option?.loop ? option.loop : anim.loop;
        this._container.spriteFrame = this._curAnim.frames[0];
        this._onComplete = option?.onComplete ? option.onComplete : anim.onComplete;
    }

    public tick(deltaTime: number) {
        if (!this._curAnim || !this._container || this._finish) return;

        this._timer += deltaTime;
        if (this._timer < this._frameInterval) return;

        this._timer -= this._frameInterval;
        this._curIndex++;
        if (this._curIndex >= this._curAnim.frames.length) {
            if (this._loop) {
                this._curIndex = 0;
            } else {
                this._curIndex = this._curAnim.frames.length - 1;
            }
            this._finish = !this._loop;
            if (this._finish && this._onComplete) {
                this._onComplete();
            }
        }
        this._container.spriteFrame = this._curAnim.frames[this._curIndex];
        if (EDITOR) {
            Log.log(`播放动画: ${this._curAnim.animName}, 当前帧: ${this._curIndex}/${this._curAnim.frames.length}, 播放速度: ${this._curPlaySpd}帧/秒`);
        }
    }

    private _editorInit: boolean = false;
    public update(dt: number): void {
        if (EDITOR) {
            if (!this._preview) return;
            if (!this._editorInit) {
                this.init();
                this.play({ name: this.previewAnim, speed: this.previewSpeed, loop: true });
                this._editorInit = true;
            }
            this.tick(dt);
        }
    }
}
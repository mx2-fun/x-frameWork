import { _decorator, CCBoolean, CCFloat, CCString, Component, Node, Sprite, SpriteAtlas, SpriteFrame } from 'cc';
import { EDITOR } from 'cc/env';
import { Log } from 'db://x-framework/core/log/Log';
const { ccclass, property, executeInEditMode } = _decorator;

@ccclass('AnimationInfo')
export class AnimationInfo {
    @property({ serializable: true })
    private _animName: string = "";
    @property({ serializable: true })
    private _playSpeed: number = 30;
    @property({ serializable: true })
    private _loop: boolean = false;

    @property({ type: CCString, tooltip: "动画名称" })
    public get animName(): string {
        return this._animName;
    }
    public set animName(value: string) {
        if (this._animName === value) {
            return;
        }
        this._animName = value;
    }

    @property({ type: CCFloat, tooltip: "播放速度,单位:帧/秒" })
    public get playSpeed(): number {
        return this._playSpeed;
    }
    public set playSpeed(value: number) {
        if (this._playSpeed === value) {
            return;
        }
        this._playSpeed = value;
    }

    @property({ type: CCBoolean, tooltip: "是否循环播放" })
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

    @property({ type: [SpriteAtlas], tooltip: "动画所在图集" })
    public get spriteAtlas(): SpriteAtlas[] {
        return this._spriteAtals;
    }
    public set spriteAtlas(value: SpriteAtlas[]) {
        if (this._spriteAtals === value) {
            return;
        }
        this._spriteAtals = value;
    }

    @property({ type: [AnimationInfo], tooltip: "动画信息" })
    public get animations(): AnimationInfo[] {
        return this._animations;
    }
    public set animations(value: AnimationInfo[]) {
        if (this._animations === value) {
            return;
        }
        this._animations = value;
    }

    @property({ type: CCString, tooltip: "默认动画名称" })
    public get defaultAnim(): string {
        return this._defaultAnim;
    }
    public set defaultAnim(value: string) {
        if (this._defaultAnim === value) {
            return;
        }
        this._defaultAnim = value;
    }

    @property({ type: Node, tooltip: "播放动画的容器节点" })
    public get playContainer(): Node | null {
        return this._playContainer;
    }
    public set playContainer(value: Node | null) {
        if (this._playContainer === value) {
            return;
        }
        this._playContainer = value;
    }

    @property({ type: Boolean, tooltip: "预览动画" })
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
        console.log(`Frame: ${this._curIndex}/${this._curAnim.frames.length}`);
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
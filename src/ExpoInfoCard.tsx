import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { loadFont as loadSans } from '@remotion/google-fonts/NotoSansTC';
import { loadFont as loadTech } from '@remotion/google-fonts/ShareTechMono';
import React from 'react';
import { z } from 'zod';
import { zColor } from '@remotion/zod-types';

const { fontFamily: sansFont } = loadSans();
const { fontFamily: techFont } = loadTech();

const infoItemSchema = z.object({
    label: z.string(),
    value: z.string(),
});

export const infoCardSchema = z.object({
    title: z.string().default("DATA_ANALYSIS"),
    themeColor: zColor().default("#00D1FF"),
    items: z.array(infoItemSchema).default([
        { label: "票價 / Price", value: "¥ 1,300" },
        { label: "營業時間 / Open", value: "10:00 - 18:00" },
        { label: "建議停留 / Time", value: "2.5 HRs" },
    ]),
    scale: z.number().min(0.5).max(3).step(0.1).default(1.5),
    titleSize: z.number().min(10).max(100).default(20),
    labelSize: z.number().min(10).max(100).default(16),
    valueSize: z.number().min(10).max(100).default(32),
});

export const ExpoInfoCard = (props: z.infer<typeof infoCardSchema>) => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // --- 動畫邏輯區 (更新：加入退場) ---

    // 1. 進場彈簧 (Enter): 0 -> 1
    const enter = spring({
        frame,
        fps,
        config: { damping: 15, stiffness: 100 },
    });

    // 2. 退場彈簧 (Exit): 影片結束前 30 幀 (1秒) 開始觸發
    const exitFrame = durationInFrames - 30;
    const exit = spring({
        frame: frame - exitFrame,
        fps,
        config: { damping: 15, stiffness: 100 },
    });

    // 3. 整合進出進度 (Progress): 
    //    進場時 (1 - 0 = 1)，退場時 (1 - 1 = 0)
    //    Math.max(0, ...) 是為了防止微小的負數運算誤差
    const progress = Math.max(0, enter - exit);

    // --- 高度計算區 (維持 V3 暴力修正版) ---
    const rowHeight = props.labelSize + props.valueSize + 30;
    const contentHeight = (props.titleSize + 50) + (props.items.length * rowHeight) + 120;

    // 4. 文字動畫：綁定 progress
    //    當 progress 從 0 變 1 (進場) -> 文字浮現
    //    當 progress 從 1 變 0 (退場) -> 文字消失
    const textOpacity = interpolate(progress, [0.5, 1], [0, 1]);
    const textSlide = interpolate(progress, [0, 1], [10, 0]);

    const heavyShadow = '0 2px 4px rgba(0,0,0,0.9)';

    return (
        <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
            <div
                className="absolute top-1/4 right-1/4 origin-top-right"
                style={{ transform: `scale(${props.scale})` }}
            >
                <div
                    style={{
                        // 讓高度跟隨 progress 變化：展開 -> 停留 -> 收合
                        height: progress * contentHeight + 'px',
                        opacity: progress, // 同步控制透明度
                        overflow: 'hidden',
                    }}
                >
                    {/* 外觀層：維持 pb-14 安全距離 */}
                    <div
                        className="bg-black/50 backdrop-blur-xl pl-6 pr-10 pt-6 pb-14 rounded-r-2xl shadow-2xl relative min-w-[350px]"
                        style={{
                            borderLeft: `6px solid ${props.themeColor}`,
                        }}
                    >
                        <div
                            className="absolute -left-[2px] top-0 bottom-0 w-[2px]"
                            style={{ backgroundColor: props.themeColor, boxShadow: `0 0 15px ${props.themeColor}` }}
                        />

                        <div style={{ opacity: textOpacity, transform: `translateY(${textSlide}px)` }}>

                            <h3
                                className="font-bold tracking-[0.2em] mb-6 uppercase border-b border-white/20 pb-3"
                                style={{
                                    fontFamily: techFont,
                                    color: props.themeColor,
                                    fontSize: props.titleSize + 'px',
                                    textShadow: '0 0 5px rgba(0,0,0,0.8)',
                                }}
                            >
                /// {props.title}
                            </h3>

                            <div className="flex flex-col gap-6">
                                {props.items.map((item, index) => (
                                    <div key={index} className="relative">
                                        <div
                                            className="text-gray-200 uppercase tracking-wider mb-1"
                                            style={{
                                                fontFamily: sansFont,
                                                fontSize: props.labelSize + 'px',
                                                textShadow: heavyShadow,
                                            }}
                                        >
                                            {item.label}
                                        </div>

                                        <div
                                            className="text-white font-bold leading-normal pb-1"
                                            style={{
                                                fontFamily: sansFont,
                                                fontSize: props.valueSize + 'px',
                                                textShadow: heavyShadow,
                                            }}
                                        >
                                            {item.value}
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};
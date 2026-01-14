import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { loadFont as loadSans } from '@remotion/google-fonts/NotoSansTC';
import { loadFont as loadTech } from '@remotion/google-fonts/ShareTechMono';
import React from 'react';
import { z } from 'zod';

const { fontFamily: sansFont } = loadSans();
const { fontFamily: techFont } = loadTech();

export const locationTagSchema = z.object({
    tourLabel: z.string().default("2025萬博行"),
    regionLabel: z.string().default("日本 大阪"),
    mainLocation: z.string().default("心齋橋"),
    subLocation: z.string().default("心斎橋 Shinsaibashi"),

    // --- 新增：文字大小控制 (預設值對應之前的 Tailwind class) ---
    tourLabelSize: z.number().min(8).max(50).step(1).default(10),    // 小標籤 (原 text-[10px])
    regionLabelSize: z.number().min(10).max(60).step(1).default(18), // 大地點 (原 text-lg)
    mainLocationSize: z.number().min(20).max(120).step(1).default(48), // 主地點 (原 text-5xl)
    subLocationSize: z.number().min(10).max(60).step(1).default(16),   // 副標 (原 text-base)
});

type LocationTagProps = z.infer<typeof locationTagSchema>;

export const ExpoLocationTag = (props: LocationTagProps) => {
    const frame = useCurrentFrame();
    const { fps, durationInFrames } = useVideoConfig();

    // --- 動畫邏輯 (維持不變) ---
    const slideIn = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
    const exitFrame = durationInFrames - 30;
    const slideOut = spring({ frame: frame - exitFrame, fps, config: { damping: 14, stiffness: 90 } });

    const xTranslation = interpolate(slideIn, [0, 1], [-550, 0]) + interpolate(slideOut, [0, 1], [0, -550]);
    const opacity = interpolate(frame, [0, 15, durationInFrames - 15, durationInFrames], [0, 1, 1, 0]);

    return (
        <AbsoluteFill style={{ backgroundColor: 'transparent' }}>
            <div
                className="absolute top-16 left-16"
                style={{
                    transform: `translateX(${xTranslation}px)`,
                    opacity: opacity,
                }}
            >
                {/* 視覺層 */}
                <div className="bg-black/20 backdrop-blur-xl rounded-lg p-6 min-w-[420px] relative overflow-hidden border border-white/10">

                    <div className="absolute left-0 top-4 bottom-4 w-[2px] bg-white/30 rounded-full" />

                    <div className="flex flex-col items-start pl-5 relative z-10">

                        {/* 1. 小標籤 */}
                        <div
                            className="border border-white/40 text-white/90 font-bold px-2 py-0.5 rounded mb-2 tracking-wider"
                            style={{
                                fontFamily: sansFont,
                                fontSize: props.tourLabelSize + 'px', // 自訂大小
                                textShadow: '0 1px 2px rgba(0,0,0,0.8)'
                            }}
                        >
                            {props.tourLabel}
                        </div>

                        {/* 2. 大地點 */}
                        <h3
                            className="text-gray-100 font-medium leading-tight tracking-wider mb-0.5"
                            style={{
                                fontFamily: sansFont,
                                fontSize: props.regionLabelSize + 'px', // 自訂大小
                                textShadow: '0 2px 4px rgba(0,0,0,0.8)'
                            }}
                        >
                            📍 {props.regionLabel}
                        </h3>

                        {/* 3. 主地點 */}
                        <h1
                            className="text-white font-black leading-none mb-3 tracking-tight"
                            style={{
                                fontFamily: sansFont,
                                fontSize: props.mainLocationSize + 'px', // 自訂大小
                                filter: 'drop-shadow(0 0 8px rgba(0,0,0,0.6)) drop-shadow(0 4px 4px rgba(0,0,0,0.8))'
                            }}
                        >
                            {props.mainLocation}
                        </h1>

                        {/* 4. 副標 */}
                        <div className="flex items-center gap-2">
                            {/* 裝飾點點跟著文字大小微調，這裡稍微寫死無妨，或者設為文字大小的 0.4 倍 */}
                            <span
                                className="rounded-full bg-[#00FFFF] animate-pulse shadow-[0_0_5px_#00FFFF]"
                                style={{ width: props.subLocationSize * 0.4, height: props.subLocationSize * 0.4 }}
                            />
                            <h2
                                className="text-[#E0FFFF] font-medium tracking-[0.2em] uppercase"
                                style={{
                                    fontFamily: techFont,
                                    fontSize: props.subLocationSize + 'px', // 自訂大小
                                    textShadow: '0 0 10px rgba(0, 0, 0, 0.9)'
                                }}
                            >
                                {props.subLocation} ///
                            </h2>
                        </div>

                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};
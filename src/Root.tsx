// src/Root.tsx
import "./index.css";
import { Composition } from "remotion";
import { ExpoLocationTag, locationTagSchema } from "./ExpoLocationTag";
import { ExpoInfoCard, infoCardSchema } from "./ExpoInfoCard";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 1. 萬用模板 (Master) - 給你臨時想打字用的 */}
      <Composition
        id="Template-Location-Master"
        component={ExpoLocationTag}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={locationTagSchema} // 啟用側邊欄編輯
        defaultProps={{
          tourLabel: "2025萬博行",
          regionLabel: "日本 大阪",
          mainLocation: "請輸入地點",
          subLocation: "LOCATION NAME",
          // 補上這些預設值
          tourLabelSize: 10,
          regionLabelSize: 18,
          mainLocationSize: 48,
          subLocationSize: 16,
        }}
      />

      <Composition
        id="Template-InfoCard"
        component={ExpoInfoCard}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={infoCardSchema}
        defaultProps={{
          title: "SPEC_SHEET",
          themeColor: "#00D1FF", // 預設：科技藍
          items: [
            { label: "票價 / Price", value: "¥ 1,300" },
            { label: "營業時間 / Open", value: "10:00 - 18:00" },
            { label: "建議停留 / Time", value: "2.5 HRs" },
          ],
          scale: 1.5,     // 整體放大
          titleSize: 24,  // 標題字大小
          labelSize: 18,  // 小標籤字大小
          valueSize: 40,  // 數值字大小 (特大)
        }}
      />
    </>
  );
};
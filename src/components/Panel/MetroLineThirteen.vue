<template>
    <div class="metro-line-thirteen">
        <div class="model-page">
            <!-- 左侧界址点坐标 -->
            <aside class="sea-left-panel">
                <div class="panel-title">界址点坐标</div>
                <div class="table-scroll coordinate-scroll">
                    <table class="info-table coordinate-table">
                        <thead>
                            <tr>
                                <th>序号</th>
                                <th>界址点号</th>
                                <th>北纬（度分秒）</th>
                                <th>东经（度分秒）</th>
                                <th>H高程</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in coordinateList" :key="item.name">
                                <td>{{ index + 1 }}</td>
                                <td>{{ item.name }}</td>
                                <td>{{ item.lat }}</td>
                                <td>{{ item.lng }}</td>
                                <td>{{ item.height }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </aside>

            <!-- 右侧宗海基本信息 -->
            <aside class="sea-right-panel">
                <div class="panel-title">宗海基本信息</div>
                <div class="table-scroll sea-info-scroll">
                    <table class="info-table sea-info-table">
                        <thead>
                            <tr>
                                <th>序号</th>
                                <th>信息项</th>
                                <th>信息值</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in seaInfoList" :key="item.label">
                                <td>{{ index + 1 }}</td>
                                <td class="info-label-cell">{{ item.label }}</td>
                                <td class="info-value-cell">{{ item.value }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <!-- 表格底部附注 -->
                <div class="remark-box">
                    <div class="remark-title">附注：</div>
                    <div class="remark-item">
                        <span class="remark-value">宗海代码：440305009001GH00102</span>
                    </div>
                    <div class="remark-item">
                        <span class="remark-value">海域(海岛)管理号：2025C44030500386</span>
                    </div>
                    <div class="remark-item">
                        <span class="remark-value">不动产单元号：440305009001GH00102W00000000</span>
                    </div>
                    <div class="remark-item">
                        <span class="remark-value">本项目水面高程为1.6m</span>
                    </div>
                    <div class="remark-item">
                        <span class="remark-value">本项目海底高程为-0.4m</span>
                    </div>
                </div>
            </aside>
        </div>
    </div>
</template>

<script setup>
// 界址点坐标
const coordinateList = [
    { name: 'K1', lat: '22°29′18.222″', lng: '113°56′23.052″', height: '-16.88' },
    { name: 'K2', lat: '22°29′17.429″', lng: '113°56′20.863″', height: '-15.00' },
    { name: 'K3', lat: '22°29′17.622″', lng: '113°56′20.971″', height: '-15.14' },
    { name: 'K4', lat: '22°29′17.913″', lng: '113°56′21.102″', height: '-15.33' },
    { name: 'K5', lat: '22°29′18.212″', lng: '113°56′21.209″', height: '-15.67' },
    { name: 'K6', lat: '22°29′18.461″', lng: '113°56′21.281″', height: '-15.80' },
    { name: 'K7', lat: '22°29′18.684″', lng: '113°56′21.300″', height: '-15.89' },
    { name: 'K8', lat: '22°29′18.889″', lng: '113°56′21.283″', height: '-15.94' },
    { name: 'K9', lat: '22°29′19.274″', lng: '113°56′22.413″', height: '-16.89' },
    { name: 'K10', lat: '22°29′18.850″', lng: '113°56′23.159″', height: '-17.18' },
    { name: 'K11', lat: '22°29′18.581″', lng: '113°56′23.858″', height: '-17.26' },
    { name: 'K12', lat: '22°29′18.553″', lng: '113°56′24.008″', height: '-17.72' },
    { name: 'K13', lat: '22°29′18.553″', lng: '113°56′24.008″', height: '-30.22' },
    { name: 'K14', lat: '22°29′18.581″', lng: '113°56′23.858″', height: '-29.76' },
    { name: 'K15', lat: '22°29′18.850″', lng: '113°56′23.159″', height: '-29.68' },
    { name: 'K16', lat: '22°29′19.274″', lng: '113°56′22.413″', height: '-29.39' },
    { name: 'K17', lat: '22°29′18.889″', lng: '113°56′21.283″', height: '-28.44' },
    { name: 'K18', lat: '22°29′18.684″', lng: '113°56′21.300″', height: '-28.39' },
    { name: 'K19', lat: '22°29′18.461″', lng: '113°56′21.281″', height: '-28.30' },
    { name: 'K20', lat: '22°29′18.212″', lng: '113°56′21.209″', height: '-28.17' },
    { name: 'K21', lat: '22°29′17.913″', lng: '113°56′21.102″', height: '-27.83' },
    { name: 'K22', lat: '22°29′17.622″', lng: '113°56′20.971″', height: '-27.64' },
    { name: 'K23', lat: '22°29′17.429″', lng: '113°56′20.863″', height: '-27.50' },
    { name: 'K24', lat: '22°29′18.222″', lng: '113°56′23.052″', height: '-29.38' },
];

// 宗海基本信息
const seaInfoList = [
    { label: '宗海权利人', value: '深圳市地铁集团有限公司' },
    { label: '权利设定方式', value: '底土' },
    { label: '投影面积', value: '0.2249 公顷' },
    { label: '宗海位置', value: '深圳市南山区后海海域' },
    { label: '用海类型一级类', value: '交通运输用海' },
    { label: '体积', value: '28112.30 m³' },
    { label: '宗海用途', value: '交通运输用海' },
    { label: '用海类型二级类', value: '路桥用海' },
    { label: '用海年限', value: '50年' },
    { label: '用海方式（二级）', value: '跨海桥梁、海底隧道' },
    { label: '用海空间层', value: '底土层' },
];

</script>
<style lang="less" scoped>
.metro-line-thirteen {
    .model-page {
        position: fixed;
        inset: 0;
        z-index: 100;
        pointer-events: none;
        font-family: "Microsoft YaHei", Arial, sans-serif;
        color: #eaf7ff;
        box-sizing: border-box;

        // 左侧界址点坐标面板
        .sea-left-panel {
            position: absolute;
            top: 0;
            left: 0;
            width: clamp(320px, 22vw, 380px);
            max-height: 72vh;
            display: flex;
            flex-direction: column;
            background: rgba(7, 27, 43, 0.90);
            border: 1px solid rgba(56, 208, 225, 0.55);
            border-radius: 6px;
            box-shadow:
                0 4px 20px rgba(0, 0, 0, 0.30),
                inset 0 0 18px rgba(28, 157, 190, 0.08);
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: auto;

            .panel-title {
                position: relative;
                flex-shrink: 0;
                height: 42px;
                line-height: 42px;
                padding: 0 14px;
                text-align: center;
                font-size: clamp(14px, 0.9vw, 17px);
                font-weight: bold;
                letter-spacing: 2px;
                color: #e9fcff;
                background: linear-gradient(90deg,
                        rgba(9, 77, 103, 0.95),
                        rgba(10, 111, 133, 0.88),
                        rgba(9, 77, 103, 0.95));
                border-bottom: 1px solid rgba(51, 213, 231, 0.55);

                &::before {
                    content: "";
                    position: absolute;
                    left: 14px;
                    top: 13px;
                    width: 3px;
                    height: 16px;
                    background: #36e4ee;
                    border-radius: 2px;
                }
            }

            .table-scroll {
                width: 100%;
                overflow: auto;

                &::-webkit-scrollbar {
                    width: 5px;
                    height: 5px;
                }

                &::-webkit-scrollbar-thumb {
                    background: rgba(57, 197, 217, 0.55);
                    border-radius: 5px;
                }

                &::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.04);
                }

                &.coordinate-scroll {
                    flex: 1;
                    min-height: 0;
                }
            }

            .info-table {
                width: 100%;
                border-collapse: separate;
                border-spacing: 0;
                table-layout: auto;
                font-size: clamp(11px, 0.67vw, 13px);
                white-space: nowrap;

                th,
                td {
                    height: 30px;
                    padding: 4px 5px;
                    text-align: center;
                    box-sizing: border-box;
                    border-right: 1px solid rgba(115, 184, 201, 0.20);
                    border-bottom: 1px solid rgba(115, 184, 201, 0.20);
                }

                th {
                    position: sticky;
                    top: 0;
                    z-index: 2;
                    height: 34px;
                    color: #7ceaf3;
                    font-weight: bold;
                    background: rgba(13, 62, 82, 0.98);
                    border-bottom: 1px solid rgba(56, 214, 228, 0.45);
                }

                td {
                    color: #e2f0f5;
                    background: rgba(8, 32, 48, 0.78);
                }

                tbody tr:nth-child(even) td {
                    background: rgba(22, 61, 78, 0.85);
                }

                tbody tr:hover td {
                    color: #ffffff;
                    background: rgba(13, 127, 151, 0.65);
                }

                tr:last-child td {
                    border-bottom: none;
                }
            }
        }

        // 右侧宗海基本信息面板
        .sea-right-panel {
            position: absolute;
            top: 0;
            right: 0;
            width: clamp(300px, 24vw, 420px);
            max-height: 72vh;
            display: flex;
            flex-direction: column;
            background: rgba(7, 27, 43, 0.90);
            border: 1px solid rgba(56, 208, 225, 0.55);
            border-radius: 6px;
            box-shadow:
                0 4px 20px rgba(0, 0, 0, 0.30),
                inset 0 0 18px rgba(28, 157, 190, 0.08);
            overflow: hidden;
            box-sizing: border-box;
            pointer-events: auto;

            .panel-title {
                position: relative;
                flex-shrink: 0;
                height: 42px;
                line-height: 42px;
                padding: 0 14px;
                text-align: center;
                font-size: clamp(14px, 0.9vw, 17px);
                font-weight: bold;
                letter-spacing: 2px;
                color: #e9fcff;
                background: linear-gradient(90deg,
                        rgba(9, 77, 103, 0.95),
                        rgba(10, 111, 133, 0.88),
                        rgba(9, 77, 103, 0.95));
                border-bottom: 1px solid rgba(51, 213, 231, 0.55);

                &::before {
                    content: "";
                    position: absolute;
                    left: 14px;
                    top: 13px;
                    width: 3px;
                    height: 16px;
                    background: #36e4ee;
                    border-radius: 2px;
                }
            }

            .table-scroll {
                width: 100%;
                overflow: auto;

                &::-webkit-scrollbar {
                    width: 5px;
                    height: 5px;
                }

                &::-webkit-scrollbar-thumb {
                    background: rgba(57, 197, 217, 0.55);
                    border-radius: 5px;
                }

                &::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.04);
                }

                &.sea-info-scroll {
                    flex: 1;
                    min-height: 0;
                }
            }

            .info-table {
                width: 100%;
                border-collapse: separate;
                border-spacing: 0;
                table-layout: auto;
                font-size: clamp(11px, 0.67vw, 13px);

                th,
                td {
                    height: 30px;
                    padding: 4px 8px;
                    text-align: center;
                    box-sizing: border-box;
                    border-right: 1px solid rgba(115, 184, 201, 0.20);
                    border-bottom: 1px solid rgba(115, 184, 201, 0.20);
                }

                th {
                    position: sticky;
                    top: 0;
                    z-index: 2;
                    height: 34px;
                    color: #7ceaf3;
                    font-weight: bold;
                    background: rgba(13, 62, 82, 0.98);
                    border-bottom: 1px solid rgba(56, 214, 228, 0.45);
                }

                td {
                    color: #e2f0f5;
                    background: rgba(8, 32, 48, 0.78);
                }

                tbody tr:nth-child(even) td {
                    background: rgba(22, 61, 78, 0.85);
                }

                tbody tr:hover td {
                    color: #ffffff;
                    background: rgba(13, 127, 151, 0.65);
                }

                tr:last-child td {
                    border-bottom: none;
                }

                .info-label-cell {
                    color: #79cbdc;
                    font-weight: 500;
                    white-space: nowrap;
                }

                .info-value-cell {
                    color: #f0f8fb;
                    white-space: normal;
                    overflow-wrap: anywhere;
                    text-align: left;
                }
            }

            /* 表格底部附注 */
            .remark-box {
                flex-shrink: 0;
                padding: 8px 12px 10px;
                font-size: clamp(10px, 0.66vw, 13px);
                line-height: 1.6;
                background: rgba(12, 44, 60, 0.75);
                border-top: 1px solid rgba(56, 208, 225, 0.45);
                box-sizing: border-box;

                .remark-title {
                    margin-bottom: 4px;
                    font-weight: bold;
                    letter-spacing: 1px;
                    color: #7ceaf3;
                }

                .remark-item {
                    margin-bottom: 4px;
                    display: flex;
                    flex-wrap: wrap;

                    &:last-child {
                        margin-bottom: 0;
                    }

                    .remark-label {
                        flex-shrink: 0;
                        color: #79cbdc;
                    }

                    .remark-value {
                        flex: 1;
                        min-width: 0;
                        color: #f0f8fb;
                        font-weight: 500;
                        overflow-wrap: anywhere;
                    }
                }
            }
        }

        // 平板适配
        @media screen and (max-width: 1024px) {
            .sea-left-panel {
                width: 40%;
                max-height: 42vh;
            }

            .sea-right-panel {
                width: 44%;
                max-height: 42vh;
            }
        }

        // 手机适配
        @media screen and (max-width: 767px) {
            .sea-left-panel {
                top: 8px;
                left: 8px;
                width: calc(100% - 16px);
                max-height: 30vh;
            }

            .sea-right-panel {
                top: auto;
                bottom: 8px;
                right: 8px;
                width: calc(100% - 16px);
                max-height: 40vh;
            }
        }
    }
}
</style>
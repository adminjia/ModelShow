import Class_Config from "module/Class_Config"

// 模型
const glbList = [
    {
        name: "地铁13号线宗海",
        data: [
            {
                url: "./3D/地铁13号线宗海.glb",
                jsonUrl: "./json/地铁13号线宗海.json",
                option: {
                    color: "#ac69a090",
                    lineColor: "#9cb5b6"
                },
                position: {
                    lat: 22.488431,
                    lon: 113.939565,
                    height: -22.6
                }
            },
            {
                url: "./3D/海底隧道1.glb",
                jsonUrl: "./json/海底隧道1.json",
                option: {
                    color: "#77999d80",
                    lineColor: "#9cb5b6"
                },
                position: {
                    lat: 22.488149,
                    lon: 113.939499,
                    height: -10.300312
                }
            },
            {
                url: "./3D/海底隧道2.glb",
                jsonUrl: "./json/海底隧道2.json",
                option: {
                    color: "#77999d80",
                    lineColor: "#9cb5b6"
                },
                position: {
                    lat: 22.488392,
                    lon: 113.939565,
                    height: -8.999351
                }
            }
        ]
    },
    {
        name: "海底隧道1",
        data: [
            {
                url: "./3D/海底隧道1.glb",
                jsonUrl: "./json/海底隧道1.json",
                option: {
                    color: "#00fff3",
                    lineColor: "#00fff3"
                },
                position: {
                    lat: 22.488149,
                    lon: 113.939499,
                    height: -10.300312
                }
            }
        ]
    },
    {
        name: "海底隧道2",
        data: [
            {
                url: "./3D/海底隧道2.glb",
                jsonUrl: "./json/海底隧道2.json",
                option: {
                    color: "#00fff3",
                    lineColor: "#00fff3"
                },
                position: {
                    lat: 22.488392,
                    lon: 113.939565,
                    height: -8.999351
                }
            }
        ]
    },
    {
        name: "码头",
        data: [
            {
                url: "./3D/码头.glb",
                jsonUrl: "",
                option: {
                    color: "#00fff3",
                    lineColor: "#00fff3"
                },
                position: {
                    lat: 22.5296786701,
                    lon: 113.8840526034,
                    height: 0
                }
            },
            {
                url: "./3D/港池.glb",
                jsonUrl: "",
                option: {
                    color: "#00fff3",
                    lineColor: "#00fff3"
                },
                position: {
                    lat: 22.5296261090,
                    lon: 113.8838322180,
                    height: 0
                }
            }
        ]
    },
    {
        name: "疏浚",
        data: [
            {
                url: "./3D/疏浚1.glb",
                jsonUrl: "",
                option: {
                    color: "#00fff3",
                    lineColor: "#00fff3"
                },
                position: {
                    lat: 22.5294043214,
                    lon: 113.8838064887,
                    height: 0
                }
            },
            {
                url: "./3D/疏浚2.glb",
                jsonUrl: "",
                option: {
                    color: "#00fff3",
                    lineColor: "#00fff3"
                },
                position: {
                    lat: 22.5294438889,
                    lon: 113.8840522222,
                    height: 0
                }
            },
            {
                url: "./3D/疏浚3.glb",
                jsonUrl: "",
                option: {
                    color: "#00fff3",
                    lineColor: "#00fff3"
                },
                position: {
                    lat: 22.5298648558,
                    lon: 113.8839581842,
                    height: 0
                }
            }
        ]
    }
]

// 默认加载模型
const referenceModel = [
    {
        name: "望海路第二段",
        url: "./3D/望海路第二段.glb",
        jsonUrl: "./json/望海路第二段.json",
        option: {
            color: "#77999d80",
            lineColor: "#9cb5b6"
        },
        position: {
            lat: 22.486711,
            lon: 113.936732,
            height: -14.167878
        }
    },
    {
        name: "望海路第三段",
        url: "./3D/望海路第三段.glb",
        jsonUrl: "./json/望海路第三段.json",
        option: {
            color: "#77999d80",
            lineColor: "#9cb5b6"
        },
        position: {
            lat: 22.489524,
            lon: 113.942043,
            height: -6.772273
        }
    }
]

// 模型版本号
const MODEL_VERSION = "20261211"
function withVersion(url) {
    if (!url) return url
    const sep = url.includes("?") ? "&" : "?"
    return `${url}${sep}v=${MODEL_VERSION}`
}

// 竖线转角阈值（度）
const CORNER_ANGLE_THRESHOLD_DEGREES = 25
// 相邻中点最小有效间距（米）
const MIN_SEGMENT_DISTANCE_METERS = 0.4
// 顶/底横线是否首尾闭合
const CLOSE_HORIZONTAL_LOOP = true

// 管理独立边线集合与标注集合
const modelLineCollections = new Set()
// 清理独立边线与点位标注
function clearModelLines() {
    const viewer = Class_Config.Viewer
    if (!viewer) return

    modelLineCollections.forEach(collection => {
        viewer.scene.primitives.remove(collection)
    })
    modelLineCollections.clear()
}

// 将向量 v 投影到单位法向量 normalUnit 所在的平面上
function projectOntoPlane(v, normalUnit, result = new Cesium.Cartesian3()) {
    const dot = Cesium.Cartesian3.dot(v, normalUnit)
    const scaledNormal = Cesium.Cartesian3.multiplyByScalar(
        normalUnit,
        dot,
        new Cesium.Cartesian3()
    )
    return Cesium.Cartesian3.subtract(v, scaledNormal, result)
}
// 向量过短或非法时返回 null
function safeNormalize(v, result = new Cesium.Cartesian3()) {
    const len = Cesium.Cartesian3.magnitude(v)
    if (!Number.isFinite(len) || len <= 1e-8) {
        return null
    }
    return Cesium.Cartesian3.divideByScalar(v, len, result)
}
// 按闭合环中点与局部向上方向计算转角，返回需要显示竖线的点索引集合
function findCornerIndices(points, thresholdDegrees = CORNER_ANGLE_THRESHOLD_DEGREES, minSegmentMeters = MIN_SEGMENT_DISTANCE_METERS) {
    const cornerSet = new Set()
    const count = points.length
    if (count < 3) {
        return cornerSet
    }

    const clampedThreshold = Math.max(0, Math.min(180, thresholdDegrees))
    const minLen = Math.max(0, minSegmentMeters)

    const bottomRing = points.map(p =>
        Cesium.Cartesian3.fromDegrees(p.lon, p.lat, p.bottom)
    )
    const topRing = points.map(p =>
        Cesium.Cartesian3.fromDegrees(p.lon, p.lat, p.top)
    )

    const centers = points.map((_, i) =>
        Cesium.Cartesian3.midpoint(bottomRing[i], topRing[i], new Cesium.Cartesian3())
    )

    for (let i = 0; i < count; i++) {
        const prev = (i - 1 + count) % count
        const next = (i + 1) % count

        const upVec = Cesium.Cartesian3.subtract(
            topRing[i],
            bottomRing[i],
            new Cesium.Cartesian3()
        )
        const localUp = safeNormalize(upVec)
        if (!localUp) {
            continue
        }

        const rawIncoming = Cesium.Cartesian3.subtract(
            centers[i],
            centers[prev],
            new Cesium.Cartesian3()
        )
        const rawOutgoing = Cesium.Cartesian3.subtract(
            centers[next],
            centers[i],
            new Cesium.Cartesian3()
        )

        const inLen = Cesium.Cartesian3.magnitude(rawIncoming)
        const outLen = Cesium.Cartesian3.magnitude(rawOutgoing)
        if (inLen < minLen || outLen < minLen) {
            continue
        }

        const projIncoming = projectOntoPlane(rawIncoming, localUp)
        const projOutgoing = projectOntoPlane(rawOutgoing, localUp)

        const incomingDir = safeNormalize(projIncoming)
        const outgoingDir = safeNormalize(projOutgoing)
        if (!incomingDir || !outgoingDir) {
            continue
        }

        const dot = Cesium.Math.clamp(
            Cesium.Cartesian3.dot(incomingDir, outgoingDir),
            -1,
            1
        )
        const turnDegrees = Cesium.Math.toDegrees(Math.acos(dot))
        const isCorner = turnDegrees + 1e-6 >= clampedThreshold

        if (isCorner) {
            cornerSet.add(i)
        }

    }

    return cornerSet
}

// 添加单条线段辅助方法
function addSegmentLine(lineCollection, p1, h1, p2, h2, color) {
    lineCollection.add({
        positions: Cesium.Cartesian3.fromDegreesArrayHeights([
            p1.lon, p1.lat, h1,
            p2.lon, p2.lat, h2
        ]),
        width: 2,
        material: Cesium.Material.fromType("Color", {
            color
        })
    })
}
// 创建边线集合
async function addModelJsonLines(item) {
    const viewer = Class_Config.Viewer
    if (!item.jsonUrl) {
        return
    }
    const url = withVersion(item.jsonUrl)
    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`读取 JSON 失败：${url}`)
    }

    const geojson = await response.json()

    // 直接按 JSON 数组原始顺序读取有效边界点，不使用 Seq 排序
    const features = (geojson.features || [])
        .filter(feature =>
            feature.geometry?.type === "Point" &&
            Array.isArray(feature.geometry.coordinates)
        )
        .map((feature, idx) => ({
            id: feature.id ?? feature.properties?.FID ?? idx,
            lon: Number(feature.geometry.coordinates[0]),
            lat: Number(feature.geometry.coordinates[1]),
            top: Number(feature.properties?.top),
            bottom: Number(feature.properties?.bottom)
        }))
        .filter(point =>
            Number.isFinite(point.lon) &&
            Number.isFinite(point.lat) &&
            Number.isFinite(point.top) &&
            Number.isFinite(point.bottom)
        )

    if (features.length < 3) {
        console.warn(`${item.name}：边界点不足 3 个，无法形成封闭环`)
        return null
    }

    const cornerIndices = findCornerIndices(
        features,
        CORNER_ANGLE_THRESHOLD_DEGREES,
        MIN_SEGMENT_DISTANCE_METERS,
        `${item.name} (${item.jsonUrl})`
    )

    const lineColor = Cesium.Color.fromCssColorString(
        item.option?.lineColor || "#00fff3"
    )

    const lineCollection = new Cesium.PolylineCollection()

    // 1. 按原始顺序逐段连接顶部与底部横线（保留所有中间点）
    for (let i = 0; i < features.length - 1; i++) {
        const curr = features[i]
        const next = features[i + 1]

        addSegmentLine(lineCollection, curr, curr.top, next, next.top, lineColor)
        addSegmentLine(lineCollection, curr, curr.bottom, next, next.bottom, lineColor)
    }

    // 2. 首尾闭合顶/底横线
    if (CLOSE_HORIZONTAL_LOOP && features.length > 2) {
        const first = features[0]
        const last = features[features.length - 1]

        addSegmentLine(lineCollection, last, last.top, first, first.top, lineColor)
        addSegmentLine(lineCollection, last, last.bottom, first, first.bottom, lineColor)
    }

    // 3. 仅在转角节点生成竖线
    features.forEach((point, index) => {
        if (cornerIndices.has(index)) {
            addSegmentLine(lineCollection, point, point.top, point, point.bottom, lineColor)
        }
    })

    viewer.scene.primitives.add(lineCollection)
    modelLineCollections.add(lineCollection)

    return lineCollection
}

// 单个模型实例化
async function createEntity(item) {
    const viewer = Class_Config.Viewer
    const position = Cesium.Cartesian3.fromDegrees(
        item.position.lon,
        item.position.lat,
        item.position.height
    )
    const entity = viewer.entities.add({
        name: item.name,
        position,
        orientation: Cesium.Transforms.headingPitchRollQuaternion(position, new Cesium.HeadingPitchRoll(Cesium.Math.toRadians(90), 0, 0)),
        model: {
            uri: withVersion(item.url),
            color: Cesium.Color.fromCssColorString(
                item.option.color
            ),
            colorBlendMode: Cesium.ColorBlendMode.MIX,
            colorBlendAmount: 1,
        }
    })

    // 加载边框线
    await addModelJsonLines(item)
    return entity
}
export default {
    async LoadModel(params) {
        const find = glbList.find(it => it.name === params)
        if (!find) {
            console.warn(`未找到模型: ${params}`)
            return
        }
        const viewer = Class_Config.Viewer

        // 清理之前加载的模型和边线
        viewer.trackedEntity = undefined
        viewer.entities.removeAll()
        clearModelLines()

        const items = find.data
        const entities = await Promise.all(items.map(item => createEntity(item)))
        if (entities.length === 0) return

        // 相机定位
        if (entities.length === 1) {
            viewer.trackedEntity = entities[0]
            viewer.flyTo(entities[0], {
                duration: 1,
                offset: new Cesium.HeadingPitchRange(
                    Cesium.Math.toRadians(345.06),
                    Cesium.Math.toRadians(-15),
                    150
                )
            })
        } else {
            const spheres = items.map(item =>
                new Cesium.BoundingSphere(
                    Cesium.Cartesian3.fromDegrees(
                        item.position.lon,
                        item.position.lat,
                        item.position.height
                    ),
                    30
                )
            )
            const boundingSphere = Cesium.BoundingSphere.fromBoundingSpheres(spheres)
            viewer.camera.flyToBoundingSphere(boundingSphere, {
                duration: 1,
                offset: new Cesium.HeadingPitchRange(
                    Cesium.Math.toRadians(345.06),
                    Cesium.Math.toRadians(-15),
                    150
                )
            })
        }
    },
    async LoadReferenceModel() {
        referenceModel.map(item => createEntity(item))
    },
    ClearModelLines() {
        clearModelLines()
    }
}
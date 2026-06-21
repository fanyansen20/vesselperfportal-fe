import { IChartData } from 'repository/interface/chart.interface'
import { rawData2 } from './chart.dummy'
import { IFormattedData } from './chart.interface'
import { sortValue } from 'common/common.service'
import { IChartSettings } from 'pages/dashboard/dashboard.interface'

export const breakpoints = [1280, 1920, 2880]

export const groupLabelMap1: Record<string, string> = {
    group_a: '0-2',
    group_b: '2-4',
    group_c: '4-6',
    group_d: '6-8',
    group_e: '8-10',
}

export const groupLabelMap2: Record<string, string> = {
    group_a: '0.00 - 2.00',
    group_b: '2.01 - 4.00',
    group_c: '4.01 - 6.00',
    group_d: '6.01 - 8.00',
    group_e: '8.01 - 10.00',
}

export const groupOverallMap1: Record<string, string> = {
    Safety: 'Safety',
    Cost: 'Cost',
    Reliability: 'Reliability',
    Quality: 'Quality',
}

export function getAllVesselNames(data: IChartData[]) {
    return Array.from(
        new Set(data?.flatMap((entry) => entry.labelValue)) || [],
    ).sort((a, b) => a.localeCompare(b))
}

export function transformRawData(
    data: IChartData[],
    groupLabelMap: Record<string, string> = groupLabelMap1,
    type?: string,
) {
    const allVessels = getAllVesselNames(data)

    const defaultGroups = Object.entries(groupLabelMap).map(([key, label]) => {
        const result: Record<string, undefined | string | number> = {
            name: label,
        }
        allVessels.forEach((vessel) => {
            result[vessel] = 0
        })
        return { key, result }
    })

    data.forEach((entry) => {
        const group = defaultGroups.find((g) => g.key === entry.name)
        if (!group) return

        entry.labelValue.forEach((vessel, idx) => {
            const value =
                type === 'percent'
                    ? entry?.percentageValue?.[idx]
                    : entry.value[idx]
            group.result[vessel] = value
        })
    })

    // Sort keys alphabetically except keep 'name' first
    return defaultGroups.map((g) => {
        const { name, ...rest } = g.result
        const sortedKeys = Object.keys(rest).sort((a, b) => a.localeCompare(b))
        const sortedObj: Record<string, string | number | undefined> = { name }
        sortedKeys.forEach((k) => {
            sortedObj[k] = rest[k]
        })
        return sortedObj
    })
}

export function getMaxValue(data: IChartData[]) {
    return Math.max(...(data?.flatMap((entry) => entry.value) || []))
}

export const colorPaletteMain = [
    '#DAB7AA',
    '#F2D473',
    '#7FB77E',
    '#93D1E1',
    '#9F9BD5',
]

export function getUniqueVessels(data: IChartData[]): string[] {
    const vesselSet = new Set<string>()
    for (const group of data) {
        for (const vessel of group.labelValue) {
            vesselSet.add(vessel)
        }
    }
    return Array.from(vesselSet)
}

export function getNonZeroLabel(
    groups: IChartData[],
    position: 'first' | 'last' = 'last',
) {
    return groups
        .map((group) => {
            const index =
                position === 'first'
                    ? group.value.findIndex((v) => v > 0)
                    : [...group.value].findIndex((v) => v > 0)

            const correctedIndex =
                position === 'last' && index !== -1
                    ? group.value.length - 1 - index
                    : index

            return correctedIndex !== -1
                ? group.labelValue[correctedIndex]
                : null
        })
        .filter(Boolean)
}

export const colors = {
    grayV4: '#909BAF',
    blueV5: '#1f4b99',
}

export const commonAxisProps = (fontSize: number) => ({
    tick: { fill: colors.grayV4, fontSize },
    stroke: colors.grayV4,
    strokeWidth: 1,
    overflow: 'elipsis',
    tickLine: false,
})

// single data
interface IRanges {
    name: string
    fill?: string
}
export const ranges1 = [
    {
        name: '0-2',
        fill: '#D47B5C',
    },
    {
        name: '2-4',
        fill: '#DAB7AA',
    },
    {
        name: '4-6',
        fill: '#F2D473',
    },
    {
        name: '6-8',
        fill: '#C7D495',
    },
    {
        name: '8-10',
        fill: '#97B03B',
    },
]

export const ranges2 = [
    {
        name: '0.00 - 2.00',
        fill: '#D47B5C',
    },
    {
        name: '2.01 - 4.00',
        fill: '#DAB7AA',
    },
    {
        name: '4.01 - 6.00',
        fill: '#F2D473',
    },
    {
        name: '6.01 - 8.00',
        fill: '#C7D495',
    },
    {
        name: '8.01 - 10.00',
        fill: '#97B03B',
    },
]
export const rangesOverall = [
    {
        name: 'Safety',
        fill: '#D47B5C',
    },
    {
        name: 'Cost',
        fill: '#DAB7AA',
    },
    {
        name: 'Reliability',
        fill: '#F2D473',
    },
    {
        name: 'Quality',
        fill: '#C7D495',
    },
]

export const rangesLine = [
    {
        name: '0-2',
        fill: '#B2D8FF',
    },
    {
        name: '2-4',
        fill: '#74A8DC',
    },
    {
        name: '4-6',
        fill: '#2766A5',
    },
    {
        name: '6-8',
        fill: '#003367',
    },
    {
        name: '8-10',
        fill: '#00264C',
    },
]

export function formatChartDataSingle(
    input: IChartData[],
    ranges: IRanges[],
    type: string,
) {
    let result: IFormattedData[] = []

    if (type === 'kpi') {
        result = Array(5)
            .fill(null)
            .map((_, i) => ({
                name: ranges[i].name,
                value: 0,
                fill: ranges[i].fill,
                percentage: 0,
            }))

        for (const item of input) {
            let index = -1
            if (item.name === 'group_a') index = 0
            else if (item.name === 'group_b') index = 1
            else if (item.name === 'group_c') index = 2
            else if (item.name === 'group_d') index = 3
            else if (item.name === 'group_e') index = 4

            if (index !== -1) {
                const value = item.value?.[0] || 0
                result[index] = {
                    ...result[index],
                    value,
                    percentage: item?.percentageValue?.[0] || 0,
                }
            }
        }
    } else if (type === 'overall') {
        result = Array(4)
            .fill(null)
            .map((_, i) => ({
                name: ranges[i].name,
                value: 0,
                fill: ranges[i].fill,
                percentage: 0,
            }))

        for (const item of input) {
            let index = -1
            if (item.name === 'Safety') index = 0
            else if (item.name === 'Cost') index = 1
            else if (item.name === 'Reliability') index = 2
            else if (item.name === 'Quality') index = 3

            if (index !== -1) {
                const value = item.value?.[0] || 0
                result[index] = {
                    ...result[index],
                    value,
                    percentage: item?.percentageValue?.[0] || 0,
                }
            }
        }
    }

    return result
}

// for average chart
export function formatChartDataDynamic(
    input: IChartData[],
    params: {
        kpiTypeChart?: string
        chartSettings: IChartSettings
        chart?: IChartData[]
        ranges?: IRanges[]
        currentTheme: 'light' | 'dark'
    },
) {
    const { kpiTypeChart, chartSettings, currentTheme } = params
    const { selectedData, selectedDataLabel } = chartSettings

    const dataLabel =
        selectedDataLabel.length > 0
            ? selectedDataLabel
            : params?.chart
                  ?.slice(0, selectedData.length)
                  .map((item) => item.labelValue[0])

    if (!input || input.length === 0) return []

    const filterChartDataByOther = input.filter((item) => {
        if (item.name === 'Other') {
            return item.value?.[0] !== null && item.value?.[0] !== undefined
        }
        return true
    })

    const generateChartData = selectedData.length
        ? [
              ...selectedData
                  .filter((selected) => !['null', null].includes(selected))
                  .map((selected, i) => {
                      selected = selected === 'null' ? 'Other' : selected
                      const getDataLabel =
                          dataLabel?.find((item) => item === selected) ||
                          dataLabel?.[i]
                      const foundItem = filterChartDataByOther.find((item) =>
                          [selected, getDataLabel].includes(item.name),
                      )

                      return {
                          name: foundItem?.name || getDataLabel || selected,
                          value: foundItem?.value?.[0] || 0,
                          valueTooltip: foundItem?.value?.[0],
                          percentage: foundItem?.percentageValue?.[0],
                      }
                  }),
              ...input
                  .filter((item) => ['No Group', 'Other'].includes(item.name))
                  .map((item) => ({
                      name: item.name,
                      value: item.value?.[0] || 0,
                      valueTooltip: item.value?.[0],
                      percentage: item.percentageValue?.[0],
                  })),
          ]
        : filterChartDataByOther.map((item) => ({
              name: item.name,
              value: item.value?.[0] || 0,
              valueTooltip: item.value?.[0],
              percentage: item.percentageValue?.[0],
          }))

    // 2️⃣ Sort dulu (tanpa warna)
    const sortedChartData = [
        ...sortValue({
            value: (generateChartData as any[])
                .filter(
                    (item) => item.name !== 'No Group' && item.name !== 'Other',
                )
                .map((item) => item.name),
            sortOrder: 'asc',
        })
            .map((item) =>
                (generateChartData as any[]).find((i) => i.name === item),
            )
            .filter(Boolean),
        ...((generateChartData as any[]).filter((i) => i.name === 'No Group') ||
            []),
        ...((generateChartData as any[]).filter((i) => i.name === 'Other') ||
            []),
    ].filter(Boolean)

    const finalResult = sortedChartData.map((item, i) => {
        const greyForOther = '#7A869B'

        return {
            ...item,
            fill:
                item.name === 'Other'
                    ? greyForOther
                    : params.ranges?.[i]?.fill ||
                      colorPalette[currentTheme][
                          i % colorPalette[currentTheme].length
                      ],
        }
    })

    return (
        kpiTypeChart === 'overall' ? finalResult : finalResult
    ) as IFormattedData[]
}

export const colorPalette = {
    light: ['#D47B5C', '#DAB7AA', '#F2D473', '#C7D495', '#97B03B'],
    dark: ['#FF703F', '#EEAF99', '#FFD757', '#CFE381', '#B6D252'],
}

export const borderPalette = [
    '#D47B5C',
    '#DAB7AA',
    '#F2D473',
    '#C7D495',
    '#97B03B',
]

export const bgPalette = ['#D47B5C', '#DAB7AA', '#F2D473', '#C7D495', '#97B03B']

// export function calculateLeftMargin(
//     data: IFormattedData[] | undefined,
// ): number {
//     if (!data || data.length === 0) return 5

//     const maxLength = Math.max(...data.map((item) => item.name.length))

//     return Math.max(5, maxLength * 3)
// }

export function calculateLeftMargin(
    data: IFormattedData[] | undefined,
): number {
    if (!data || data.length === 0) return 5

    let maxLength = 0
    let hasSpace = false

    for (const item of data) {
        if (item.name.includes(' ')) hasSpace = true
        const length = Math.min(item.name.length, 12)
        if (length > maxLength) maxLength = length
    }

    return Math.max(5, maxLength * 3 + (hasSpace ? 5 : 0))
}

export function formatSingleLineText(
    text: string,
    maxLength: number = 10,
    cutLength: number = 7,
) {
    const noBreakText = text.replace(/ /g, '\u00A0')

    return noBreakText.length > maxLength
        ? `${noBreakText.substring(0, cutLength)}...`
        : noBreakText
}

export function formatElipsisText(value: string, count: number): string {
    if (count >= 5) {
        return value.length > 6 ? `${value.substring(0, 3)}...` : value
    } else if (count === 4) {
        return value.length > 6 ? `${value.substring(0, 3)}...` : value
    } else if (count === 3) {
        return value.length > 10 ? `${value.substring(0, 8)}...` : value
    } else if (count === 3) {
        return value.length > 12 ? `${value.substring(0, 10)}...` : value
    } else if (count === 2) {
        return value.length > 14 ? `${value.substring(0, 12)}...` : value
    } else if (count === 1) {
        return value.length > 16 ? `${value.substring(0, 14)}...` : value
    }
    return value
}

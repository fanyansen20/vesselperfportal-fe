import { IDropdownItem } from 'loglines-component'
import { generateKpiCostTypeOptions } from './dropdown.service'
import { TFunction } from 'i18next'

export const kpiSafetyType = (t: TFunction): IDropdownItem[] => [
    { label: t('kpi_safety.overall_safety_index'), value: 'OveralSafetyIndex' },
    { label: t('kpi_safety.norm_ptd'), value: 'NormPtd' },
    { label: t('kpi_safety.norm_lti'), value: 'NormLti' },
    { label: t('kpi_safety.norm_rwc'), value: 'NormRwc' },
    { label: t('kpi_safety.norm_mtc'), value: 'NormMtc' },
    { label: t('kpi_safety.norm_fac'), value: 'NormFac' },
    { label: t('kpi_safety.norm_near_miss'), value: 'NormNearMisses' },
]

export const kpiReliabilityType = (t: TFunction): IDropdownItem[] => [
    {
        label: t('kpi_reliability.overall_reliability_index'),
        value: 'OverallReliabilityIndex',
    },
    {
        label: t('kpi_reliability.norm_total_pms_overdue'),
        value: 'NormTotalPmsOverdue',
    },
    {
        label: t('kpi_reliability.norm_critical_pms_overdue'),
        value: 'NormPmsCriticalJobsOverdue',
    },
    {
        label: t('kpi_reliability.norm_non_critical_pms_overdue'),
        value: 'NormNonCritPmsOverdue',
    },
    {
        label: t('kpi_reliability.norm_total_offhire_days'),
        value: 'NormOffhireTotal',
    },
    { label: t('kpi_reliability.norm_vessel_age'), value: 'NormVesselAge' },
    {
        label: t('kpi_reliability.norm_year_since_last_dd'),
        value: 'NormYearSinceLastDD',
    },
]

export const kpiQualityType = (t: TFunction): IDropdownItem[] => [
    {
        label: t('kpi_quality.overall_quality_index'),
        value: 'OverallQualityIndex',
    },
    {
        label: t('kpi_quality.norm_high_risk_deficiency'),
        value: 'NormHighRiskDef',
    },
    {
        label: t('kpi_quality.norm_detained_deficiency'),
        value: 'NormDetainedDef',
    },
    // { label: 'Normalised 12m PSC score', value: 'Norm12mPsc' },
    // { label: 'Normalised RS deficiency score', value: 'NormRsDef' },
    { label: t('kpi_quality.norm_pre_psc'), value: 'NormPrePsc' },
    // {
    //     label: 'Normalised total PSC severity score',
    //     value: 'NormTotalPsc`',
    // },
]

export const kpiOverallType = (t: TFunction): IDropdownItem[] => [
    { label: t('kpi_overall.overall_kpi_index'), value: 'OverallKpi' },
    {
        label: t('kpi_overall.overall_vessel_scoring'),
        value: 'OverallAvgVessel',
    },
    {
        label: t('kpi_overall.overall_safety_index'),
        value: 'OveralSafetyIndex',
    },
    { label: t('kpi_overall.overall_cost_index'), value: 'OverallCostIndex' },
    {
        label: t('kpi_overall.overall_reliability_index'),
        value: 'OverallReliabilityIndex',
    },
    {
        label: t('kpi_overall.overall_quality_index'),
        value: 'OverallQualityIndex',
    },
]

export const kpiCostType = (t: TFunction): IDropdownItem[] =>
    generateKpiCostTypeOptions(new Date().getFullYear(), t)

export const dashboardType = (t: TFunction): IDropdownItem[] => [
    { label: t('dashboard_type.safety'), value: 'Safety' },
    { label: t('dashboard_type.cost'), value: 'Cost' },
    { label: t('dashboard_type.reliability'), value: 'Reliability' },
    { label: t('dashboard_type.quality'), value: 'Quality' },
    { label: t('dashboard_type.overall'), value: 'Overall' },
    // { label: 'Emission', value: 'Emission' },
]

export const chartType = (t: TFunction): IDropdownItem[] => [
    { label: t('chart_type.list'), value: 'List' },
    { label: t('chart_type.stacked'), value: 'Stacked' },
    { label: t('chart_type.area'), value: 'Area' },
    { label: t('chart_type.pie'), value: 'Pie' },
    { label: t('chart_type.bar'), value: 'Bar' },
]

export const fileType = (t: TFunction): IDropdownItem[] => [
    { label: t('file_type.export_as_excel'), value: 'excel' },
    { label: t('file_type.export_as_pdf'), value: 'pdf' },
]

export const year: IDropdownItem[] = Array.from(
    { length: new Date().getFullYear() - 2020 + 1 },
    (_, i) => {
        const year = (2020 + i).toString()
        return { label: year, value: year }
    },
)

export const FilterType = (t: TFunction): IDropdownItem[] => [
    { label: t('form.fleet_group'), value: 'fleetGroup' },
    { label: t('form.vessel_name'), value: 'vesselName' },
    { label: t('form.vessel_type'), value: 'vesselType' },
    { label: t('form.vessel_manager'), value: 'vesselManager' },
    { label: t('form.superintendent'), value: 'superintendent' },
    { label: t('form.shipyard'), value: 'shipyard' },
    { label: t('form.sister_group'), value: 'sisterGroup' },
]

export const roleTranslateMap = (t: TFunction): Record<string, string> => ({
    Regular: t('role.regular') || 'User Regular',
    Admin: t('role.admin') || 'Admin',
    Superadmin: t('role.superadmin') || 'Super Admin',
    Unapproved: t('role.unapproved') || 'Unapproved',
})

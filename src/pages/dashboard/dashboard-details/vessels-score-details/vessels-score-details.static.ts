import { TFunction } from 'i18next'

export const vesselTypeTabMenuClasses = {
    ACTIVE: 'themes-text-yansen-blue-v3 border-b-[3px] !border-[--yansen-blue-v3]',
    DEFAULT: 'p-4 cursor-pointer select-none text-size-M 3k:text-size-L',
}

export const safetyScore = (t: TFunction) => [
    { label: t('safety.actual_scores'), key: 'parent' },
    {
        label: t('safety.permanent_total_disability'),
        key: 'permanentTotalDisability',
        tooltipText: t('safety.permanent_total_disability_tooltip'),
    },
    {
        label: t('safety.lost_time_injuries'),
        key: 'lostTimeInjuries',
        tooltipText: t('safety.lost_time_injuries_tooltip'),
    },
    {
        label: t('safety.restricted_working_conditions'),
        key: 'restrictedWorkingCondition',
        tooltipText: t('safety.restricted_working_conditions_tooltip'),
    },
    {
        label: t('safety.medical_treatment_case'),
        key: 'medicalTreatmentCase',
        tooltipText: t('safety.medical_treatment_case_tooltip'),
    },
    {
        label: t('safety.first_aid_case'),
        key: 'firstAidCase',
        tooltipText: t('safety.first_aid_case_tooltip'),
    },
    {
        label: t('safety.near_misses'),
        key: 'nearMisses',
        tooltipText: t('safety.near_misses_tooltip'),
    },
    { label: t('safety.weighted_scores'), key: 'parent' },
    {
        label: t('safety.permanent_total_disability_weight'),
        key: 'normPermanentTotalDisabilityWeight',
    },
    {
        label: t('safety.lost_time_injuries_weight'),
        key: 'normLostTimeInjuryWeight',
    },
    {
        label: t('safety.restricted_working_conditions_weight'),
        key: 'normRestrictedWorkingConditionWeight',
    },
    {
        label: t('safety.medical_treatment_case_weight'),
        key: 'normMedicalTreatmentCaseWeight',
    },
    { label: t('safety.first_aid_case_weight'), key: 'normFirstAidCaseWeight' },
    { label: t('safety.near_misses_weight'), key: 'normNearMissesWeight' },
    { label: t('safety.normalised_scores'), key: 'parent' },
    {
        label: t('safety.norm_permanent_total_disability'),
        key: 'normPermanentTotalDisability',
    },
    {
        label: t('safety.norm_lost_time_injuries'),
        key: 'normLostTimeInjuries',
    },
    {
        label: t('safety.norm_restricted_working_conditions'),
        key: 'normRestrictedWorkingConditions',
    },
    {
        label: t('safety.norm_medical_treatment_case'),
        key: 'normMedicalTreatmentCase',
    },
    { label: t('safety.norm_first_aid_case'), key: 'normFirstAidCase' },
    { label: t('safety.norm_near_misses'), key: 'normNearMisses' },
    {
        label: t('safety.overall_safety_index'),
        key: 'overallSafetyIndex',
        tooltipText: t('safety.overall_safety_index_tooltip'),
    },
]

export const vesselTypeDetailsNumberFormat = {
    nonDecimal: [
        'Permanent Total Disability',
        'Lost Time Injuries',
        'Restricted Working Conditions',
        'Medical Treatment Case',
        'First Aid Case',
        'Near Misses',
        'Total off-hire Weight',
        'Vessel Age Weight',
        'Years from last Dry Docking Weight',
    ],
    twoDigitDecimal: [
        'Normalised Permanent Total Disability Score',
        'Normalised Lost Time Injuries Score',
        'Normalised Restricted Working Conditions Score',
        'Normalised Medical Treatment Case',
        'Normalised First Aid Case',
        'Normalised Near Misses',
        'Overall Safety Index',
        'Normalised CAGR score',
        'Normalised OPEX',
        'Normalised Percentage Change',
        'Normalised Average OPEX',
        'Overall Cost Index',
        'Vessel Age',
        'Years from last Dry Docking',
        'Normalised total offhire',
        'Normalised Vessel Age',
        'Normalised Time since last dry docking',
        'Overall reliability index',
        'Total off-hire',
        'Normalised Total PMS Overdue Job',
        'Normalised Critical PMS Overdue Job',
        'Normalised Non Critical PMS Overdue Job',
        'Normalised High Risk Deficiency',
        'Normalised Detained Deficiency',
        'Normalised 12M PSC Severity',
        'Normalised RS Deficiency',
        'Normalised Pre-PSC Deficiency per Inspection',
        'Normalised Total PSC Severity',
        'Overall Quality Index',
        'Pre-PSC Deficiency per Inspection',
    ],
    thousandsTwoDigitDecimal: ['OPEX', 'Average OPEX'],
    percentageDecimal: ['Percentage Change'],
    percentageTwoDigitDecimal: ['CAGR (Compound Annual Growth Rate) Score'],
    fullMonthDate: ['Last Dry Docking Date'],
}
export const reliabilityScore = (t: TFunction) => [
    { label: t('reliability.actual_scores'), key: 'parent' },
    {
        label: t('reliability.total_pms_jobs_overdue'),
        key: 'pmsTotal',
        tooltipText: t('reliability.total_pms_jobs_overdue_tooltip'),
    },
    {
        label: t('reliability.pms_critical_jobs_overdue'),
        key: 'pmsCriticalJobsOverdue',
        tooltipText: t('reliability.pms_critical_jobs_overdue_tooltip'),
    },
    {
        label: t('reliability.pms_non_critical_jobs_overdue'),
        key: 'pmsNonCriticalJobsOverdue',
    },
    {
        label: t('reliability.total_offhire_days'),
        key: 'offhireTotal',
        tooltipText: t('reliability.total_offhire_days_tooltip'),
    },
    {
        label: t('reliability.vessel_age'),
        key: 'vesselAge',
        tooltipText: t('reliability.vessel_age_tooltip'),
    },
    { label: t('reliability.last_dry_docking_date'), key: 'lastDryDocking' },
    {
        label: t('reliability.years_from_last_dry_docking'),
        key: 'yearsFromLastDD',
        tooltipText: t('reliability.years_from_last_dry_docking_tooltip'),
    },
    { label: t('reliability.weighted_scores'), key: 'parent' },
    {
        label: t('reliability.total_pms_jobs_overdue_weight'),
        key: 'normPmsTotalWeight',
    },
    {
        label: t('reliability.pms_critical_jobs_overdue_weight'),
        key: 'normPmsCriticalWeight',
    },
    {
        label: t('reliability.total_offhire_weight'),
        key: 'normOffhireTotalWeight',
    },
    { label: t('reliability.vessel_age_weight'), key: 'normVesselAgeWeight' },
    {
        label: t('reliability.years_from_last_dry_docking_weight'),
        key: 'normYearSinceLastDDWeight',
    },
    { label: t('reliability.normalised_scores'), key: 'parent' },
    {
        label: t('reliability.normalised_total_pms_overdue_job'),
        key: 'normPmsTotal',
    },
    {
        label: t('reliability.normalised_critical_pms_overdue_job'),
        key: 'normPmsCritical',
    },
    {
        label: t('reliability.normalised_non_critical_pms_overdue_job'),
        key: 'normPmsNonCritical',
    },
    {
        label: t('reliability.normalised_total_offhire'),
        key: 'normOffhireTotal',
    },
    {
        label: t('reliability.normalised_vessel_age'),
        key: 'normVesselAge',
    },
    {
        label: t('reliability.normalised_time_since_last_dry_docking'),
        key: 'normYearSinceLastDD',
    },
    {
        label: t('reliability.overall_reliability_index'),
        key: 'overallReliabilityIndex',
        tooltipText: t('reliability.overall_reliability_index_tooltip'),
    },
]

export const qualityScore = (t: TFunction) => [
    { label: t('quality.actual_scores'), key: 'parent' },
    {
        label: t('quality.high_risk_deficiency'),
        key: 'highRiskDef',
        tooltipText: t('quality.high_risk_deficiency_tooltip'),
    },
    {
        label: t('quality.detained_deficiency'),
        key: 'detainedDef',
        tooltipText: t('quality.detained_deficiency_tooltip'),
    },
    { label: t('quality.psc_severity_12m'), key: 'pscSeverity12M' },
    { label: t('quality.rs_deficiency'), key: 'rsDeficiency' },
    { label: t('quality.pre_psc_inspection'), key: 'prePscInspection' },
    { label: t('quality.pre_psc_deficiencies'), key: 'prePsc' },
    {
        label: t('quality.pre_psc_def_per_inspection'),
        key: 'prePscDefPerInspection',
        tooltipText: t('quality.pre_psc_def_per_inspection_tooltip'),
    },
    { label: t('quality.total_psc_severity'), key: 'totalPscSeverity' },
    { label: t('quality.weighted_scores'), key: 'parent' },
    { label: t('quality.high_risk_def_weight'), key: 'normHighRiskDefWeight' },
    { label: t('quality.detained_def_weight'), key: 'normDetainedDefWeight' },
    {
        label: t('quality.psc_severity_12m_weight'),
        key: 'pscSeverity12MWeight',
    },
    { label: t('quality.rs_deficiency_weight'), key: 'rsDeficiencyWeight' },
    { label: t('quality.pre_psc_weight'), key: 'normPrePscWeight' },
    {
        label: t('quality.total_psc_severity_weight'),
        key: 'totalPscSeverityWeight',
    },
    { label: t('quality.normalised_scores'), key: 'parent' },
    { label: t('quality.norm_high_risk_def'), key: 'normHighRiskDef' },
    { label: t('quality.norm_detained_def'), key: 'normDetainedDef' },
    {
        label: t('quality.norm_psc_severity_12m'),
        key: 'normalisedPscSeverity12M',
    },
    { label: t('quality.norm_rs_deficiency'), key: 'normalisedRsDeficiency' },
    { label: t('quality.norm_pre_psc'), key: 'normPrePsc' },
    {
        label: t('quality.norm_total_psc_severity'),
        key: 'normalisedTotalPscSeverity',
    },
    {
        label: t('quality.overall_quality_index'),
        key: 'overallQualityIndex',
        tooltipText: t('quality.overall_quality_index_tooltip'),
    },
]

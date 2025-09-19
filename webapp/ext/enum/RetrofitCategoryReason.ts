enum RetrofitCategoryReason {
    NO_LOCK_ENTRIES = 'NoLockEntries',
    HAS_CSOL_CONFLICTS = 'HasCsolConflicts',
    SAP_NOTE_INSIDE = 'SapNoteInside',
    PFCG_ROLE_OBJECTS = 'PfcgRoleObjects',
    BW_OBJECTS = 'BwObjects',
    RECATEGORIZATION_FAILED = 'ReCategorizationFailed',
    CATEGORIZATION_RESULT_CHANGED = 'CategorizationResultChanged',
    IMPORT_TOC_FAILED = 'ImportTocFailed',
    ADJUST_ORIGINAL_SYSTEM_FOR_OBJECT_FAILED = 'AdjustOriginalSystemForObjectFailed',
    COPY_OBJECT_TO_TARGET_TR_FAILED = 'CopyObjectToTargetTrFailed',
}
export default RetrofitCategoryReason;

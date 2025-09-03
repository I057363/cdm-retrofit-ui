enum RetrofitCategory {
    MANUAL = 'Manual',
    AUTOMATIC = 'Auto',
    MIXED = 'Mixed',
}
enum RetrofitCategoryReason {
    NO_LOCK_ENTRIES = 'NoLockEntries',
    HAS_CSOL_CONFLICTS = 'HasCsolConflicts',
    SAP_NOTE_INSIDE = 'SapNoteInside',
    PFCG_ROLE_OBJECTS = 'PfcgRoleObjects',
    BW_OBJECTS = 'BwObjects',
}
export { RetrofitCategory, RetrofitCategoryReason };

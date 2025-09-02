enum RetrofitCategory {
    MANUAL = 'Manual',
    AUTOMATIC = 'Auto',
    MIXED = 'Mixed',
}
enum RetrofitCategoryReason {
    NO_LOCK_ENTRIES = 'NoLockEntries',
    HAS_CSOL_CONFLICTS = 'HasCsolConflicts',
    SAP_NOTE_INSIDE = 'SapNoteInside',
    HAS_PFCG_ROLE_OBJECTS = 'HasPfcgRoleObjects',
    HAS_BW_OBJECTS = 'HasBwObjects',
}
export { RetrofitCategory, RetrofitCategoryReason };

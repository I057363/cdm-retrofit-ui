enum TransportRequestStatus {
    RELEASED = 'Released',
    RELEASE_FAILED = 'ReleaseFailed',
    RUNNING = 'Running',
    DEPLOYED = 'Deployed',
    FAILED = 'Failed',
    MODIFIABLE = 'Modifiable',
    CREATION_PENDING = 'CreationPending',
    CREATION_FAILED = 'CreationFailed',
    REPAIRED = 'Repaired',
    TO_BE_RELEASED = 'ToBeReleased',
    TO_BE_IMPORTED = 'ToBeImported',
}

export default TransportRequestStatus;

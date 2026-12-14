type ServerProcessState = "failed" | "ready" | "restarting" | "starting";
interface ServerProcessStatus {
    isConfigRestart?: boolean;
    label: string;
    message?: string;
    restartCount: number;
    state: ServerProcessState;
}
declare const SERVER_STATUS_IPC: {
    changed: string;
    get: string;
};

export { SERVER_STATUS_IPC as a };
export type { ServerProcessStatus as S, ServerProcessState as b };
